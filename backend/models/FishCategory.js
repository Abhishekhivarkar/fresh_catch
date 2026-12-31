
import mongoose from "mongoose";

const fishCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    imageUrl: {
      type: String,
      required: true,
    },

    cloudinaryPublicId: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const FishCategory = mongoose.model(
  "FishCategory",
  fishCategorySchema
);

export default FishCategory;
