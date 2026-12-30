import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Fish, Eye, EyeOff, LockKeyhole, Mail, KeyRound } from "lucide-react";
import api from "../../services/api";

function AdminRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    secret: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.password.length < 12) {
      setError("Password must contain at least 12 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        email: formData.email,
        password: formData.password,
        secret: formData.secret,
      });

      setSuccess(response.data.message || "Admin registered successfully!");

      setTimeout(() => {
        navigate("/admin/login");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-7 sm:p-9">

        <div className="flex flex-col items-center mb-7">
          <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center mb-3">
            <Fish size={30} className="text-cyan-700" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Create Admin Account
          </h1>

          <p className="text-sm text-slate-500 mt-2 text-center">
            Register a new Fresh Catch administrator
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Admin Email
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                required
                className="w-full border border-slate-300 rounded-lg pl-10 pr-3 py-3 outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Password
            </label>

            <div className="relative">
              <LockKeyhole className="absolute left-3 top-3.5 text-slate-400" size={18} />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 12 characters"
                required
                className="w-full border border-slate-300 rounded-lg pl-10 pr-12 py-3 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Enter password again"
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-3 outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Secret */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Admin Secret Key
            </label>

            <div className="relative">
              <KeyRound className="absolute left-3 top-3.5 text-slate-400" size={18} />

              <input
                type={showSecret ? "text" : "password"}
                name="secret"
                value={formData.secret}
                onChange={handleChange}
                placeholder="Enter admin secret key"
                required
                className="w-full border border-slate-300 rounded-lg pl-10 pr-12 py-3 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <button
                type="button"
                onClick={() => setShowSecret(!showSecret)}
                className="absolute right-3 top-3 text-slate-400"
              >
                {showSecret ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {/* Messages */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 text-green-700 text-sm p-3 rounded-lg">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? "Creating Account..." : "Register Admin"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an admin account?{" "}
          <Link
            to="/admin/login"
            className="text-cyan-700 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default AdminRegister;
