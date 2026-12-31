
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import Admin from "../models/Admin.js";

const isProduction = process.env.NODE_ENV === "production";

const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY_DAYS = 7;

const accessCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
  maxAge: 15 * 60 * 1000,
};

const refreshCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/api/auth",
  maxAge: REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
};

const generateAccessToken = (admin) => {
  return jwt.sign(
    {
      id: admin._id.toString(),
      role: admin.role,
      type: "access",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: ACCESS_TOKEN_EXPIRY,
    }
  );
};

const generateRefreshToken = (admin) => {
  return jwt.sign(
    {
      id: admin._id.toString(),
      role: admin.role,
      type: "refresh",
      jti: crypto.randomUUID(),
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie("adminToken", accessToken, accessCookieOptions);
  res.cookie("adminRefreshToken", refreshToken, refreshCookieOptions);
};

const clearAuthCookies = (res) => {
  res.clearCookie("adminToken", accessCookieOptions);
  res.clearCookie("adminRefreshToken", refreshCookieOptions);
};

// ADMIN LOGIN
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const accessToken = generateAccessToken(admin);
    const refreshToken = generateRefreshToken(admin);

    admin.refreshTokenHash = hashToken(refreshToken);
    admin.refreshTokenExpiresAt = new Date(
      Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000
    );

    await admin.save();

    setAuthCookies(res, accessToken, refreshToken);

    return res.status(200).json({
      success: true,
      message: "Admin login successful.",
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed.",
    });
  }
};

// REFRESH ACCESS TOKEN
export const refreshAdminToken = async (req, res) => {
  try {
    const refreshToken = req.cookies?.adminRefreshToken;

    if (!refreshToken) {
      clearAuthCookies(res);

      return res.status(401).json({
        success: false,
        message: "Refresh token missing. Please login again.",
      });
    }

    let decoded;

    try {
      decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET
      );
    } catch {
      clearAuthCookies(res);

      return res.status(401).json({
        success: false,
        message: "Refresh token expired or invalid.",
      });
    }

    if (decoded.type !== "refresh" || decoded.role !== "admin") {
      clearAuthCookies(res);

      return res.status(401).json({
        success: false,
        message: "Invalid refresh token.",
      });
    }

    const admin = await Admin.findById(decoded.id).select(
      "+refreshTokenHash"
    );

    if (!admin || !admin.refreshTokenHash) {
      clearAuthCookies(res);

      return res.status(401).json({
        success: false,
        message: "Admin session not found. Please login again.",
      });
    }

    const incomingHash = hashToken(refreshToken);

    const tokenMatches = crypto.timingSafeEqual(
      Buffer.from(incomingHash, "hex"),
      Buffer.from(admin.refreshTokenHash, "hex")
    );

    if (
      !tokenMatches ||
      !admin.refreshTokenExpiresAt ||
      admin.refreshTokenExpiresAt <= new Date()
    ) {
      clearAuthCookies(res);

      return res.status(401).json({
        success: false,
        message: "Refresh token revoked or expired.",
      });
    }

    // Rotate refresh token
    const newAccessToken = generateAccessToken(admin);
    const newRefreshToken = generateRefreshToken(admin);

    admin.refreshTokenHash = hashToken(newRefreshToken);
    admin.refreshTokenExpiresAt = new Date(
      Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000
    );

    await admin.save();

    setAuthCookies(res, newAccessToken, newRefreshToken);

    return res.status(200).json({
      success: true,
      message: "Session refreshed successfully.",
    });
  } catch (error) {
    console.error("Token refresh error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to refresh session.",
    });
  }
};

// VERIFY ADMIN SESSION
export const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.id);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin account not found.",
      });
    }

    return res.status(200).json({
      success: true,
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch admin profile.",
    });
  }
};

// ADMIN LOGOUT
export const adminLogout = async (req, res) => {
  try {
    const refreshToken = req.cookies?.adminRefreshToken;

    if (refreshToken) {
      try {
        const decoded = jwt.verify(
          refreshToken,
          process.env.JWT_REFRESH_SECRET
        );

        await Admin.findByIdAndUpdate(decoded.id, {
          $set: {
            refreshTokenHash: null,
            refreshTokenExpiresAt: null,
          },
        });
      } catch {
        // Continue clearing cookies even if refresh token is invalid
      }
    }

    clearAuthCookies(res);

    return res.status(200).json({
      success: true,
      message: "Admin logged out successfully.",
    });
  } catch (error) {
    console.error("Admin logout error:", error);

    clearAuthCookies(res);

    return res.status(500).json({
      success: false,
      message: "Logout failed.",
    });
  }
};

// ADMIN REGISTRATION
export const registerAdmin = async (req, res) => {
  try {
    const { email, password, secret } = req.body;

    if (!process.env.ADMIN_REGISTER_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Admin registration is not configured.",
      });
    }

    if (
      typeof secret !== "string" ||
      secret !== process.env.ADMIN_REGISTER_SECRET
    ) {
      return res.status(403).json({
        success: false,
        message: "Invalid admin secret.",
      });
    }

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      password.length < 12
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid email and password of at least 12 characters are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({
      email: normalizedEmail,
    });

    if (existingAdmin) {
      return res.status(409).json({
        success: false,
        message: "Admin with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = await Admin.create({
      email: normalizedEmail,
      password: hashedPassword,
      role: "admin",
    });

    return res.status(201).json({
      success: true,
      message: "Admin registered successfully.",
      data: {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Admin registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to register admin.",
    });
  }
};
