
import ShopSettings from "../models/ShopSettings.js";

// Default shop settings
const defaultSettings = {
  shopName: "Fresh Catch Fish Mart",
  tagline: "Cleaned & Cut to Your Preference",
  whatsappNumber: "919284857711",
  location: "Dudulgaon, Pune",
};

// GET - Fetch shop settings (Public)
export const getSettings = async (req, res) => {
  try {
    let settings = await ShopSettings.findOne();

    // Create default settings if none exist
    if (!settings) {
      settings = await ShopSettings.create(defaultSettings);
    }

    return res.status(200).json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error("Get settings error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch shop settings.",
    });
  }
};

// PUT - Update shop settings (Admin only)
export const updateSettings = async (req, res) => {
  try {
    const {
      shopName,
      tagline,
      whatsappNumber,
      location,
    } = req.body;

    if (
      typeof shopName !== "string" ||
      !shopName.trim() ||
      typeof whatsappNumber !== "string" ||
      !/^\d{10,15}$/.test(whatsappNumber) ||
      typeof location !== "string" ||
      !location.trim() ||
      typeof tagline !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid shop settings.",
      });
    }

    const settingsData = {
      shopName: shopName.trim(),
      tagline: tagline.trim(),
      whatsappNumber,
      location: location.trim(),
    };

    const settings = await ShopSettings.findOneAndUpdate(
      {},
      settingsData,
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Shop settings updated successfully.",
      data: settings,
    });
  } catch (error) {
    console.error("Update settings error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update shop settings.",
    });
  }
};
