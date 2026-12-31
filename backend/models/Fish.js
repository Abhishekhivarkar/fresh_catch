
import mongoose from "mongoose";

const fishSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      default: "",
      trim: true,
    },

    localName: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Sea Fish", "Freshwater", "Shellfish"],
    },

    fishCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FishCategory",
      default: null,
    },

    price: {
      type: Number,
      required: true,
      min: 1,
    },

    unit: {
      type: String,
      required: true,
      enum: ["500g", "1kg"],
    },

    // Cloudinary image details
    imageUrl: {
      type: String,
      default: "",
    },

    cloudinaryPublicId: {
      type: String,
      default: "",
    },

    // Fallback for older records
    emoji: {
      type: String,
      default: "🐟",
    },

    tag: {
      type: String,
      default: "Fresh Catch",
    },
pricePerKg: {
  type: Number,
  min: 1,
},
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Fish = mongoose.model("Fish", fishSchema);

export default Fish;
