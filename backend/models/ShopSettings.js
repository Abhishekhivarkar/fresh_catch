
import mongoose from "mongoose";

const shopSettingsSchema = new mongoose.Schema(
  {
    shopName: {
      type: String,
      required: true,
      trim: true,
    },
    tagline: {
      type: String,
      default: "",
      trim: true,
    },
    whatsappNumber: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const ShopSettings = mongoose.model(
  "ShopSettings",
  shopSettingsSchema
);

export default ShopSettings;
