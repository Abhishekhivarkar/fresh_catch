import mongoose from "mongoose";
import Fish from "../models/Fish.js";
import FishCategory from "../models/FishCategory.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";


const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "fresh-catch/fish",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};
const allowedFields = [
  "name",
  "subtitle",
  "localName",
  "category",
  "fishCategory",
  "price",
  "pricePerKg",
  "unit",
  "emoji",
  "tag",
  "inStock",
];

const getAllowedFishData = (body) => {
  const data = {};

  allowedFields.forEach((field) => {
    if (Object.hasOwn(body, field)) {
      data[field] = body[field];
    }
  });

  return data;
};
const normalizeFishPricing = (data) => {
  // New pricing system
  if (data.pricePerKg !== undefined) {
    data.price = Number(data.pricePerKg);
    data.unit = "1kg";
  }

  // Old pricing system compatibility
  else if (data.price !== undefined && data.unit !== undefined) {
    data.pricePerKg =
      data.unit === "500g"
        ? Number(data.price) * 2
        : Number(data.price);
  }

  return data;
};
const validateFishCategory = async (categoryId) => {
  if (!mongoose.isValidObjectId(categoryId)) {
    return false;
  }

  const category = await FishCategory.findById(categoryId);

  return Boolean(category);
};
// GET all fish
export const getAllFish = async (req, res) => {
  try {
    const fish = await Fish.find()
  .populate("fishCategory", "name imageUrl")
  .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: fish.length,
      data: fish,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET single fish
export const getFishById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid fish ID",
      });
    }

    const fish = await Fish.findById(id)
  .populate("fishCategory", "name imageUrl");

    if (!fish) {
      return res.status(404).json({
        success: false,
        message: "Fish not found",
      });
    }

    res.status(200).json({
      success: true,
      data: fish,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// CREATE fish

export const createFish = async (req, res) => {
  try {
    const fishData = normalizeFishPricing(
  getAllowedFishData(req.body)
);
    // Validate selected fish category
    if (fishData.fishCategory) {
      const isValid = await validateFishCategory(
        fishData.fishCategory
      );

      if (!isValid) {
        return res.status(400).json({
          success: false,
          message: "Invalid fish category selected.",
        });
      }
    }

    // Upload image to Cloudinary
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      fishData.imageUrl = result.secure_url;
      fishData.cloudinaryPublicId = result.public_id;
    }

    const fish = await Fish.create(fishData);

    res.status(201).json({
      success: true,
      message: "Fish created successfully.",
      data: fish,
    });
  } catch (error) {
    console.error("Create fish error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create fish.",
      error: error.message,
    });
  }
};


// UPDATE fish

export const updateFish = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid fish ID.",
      });
    }

    const updateData = normalizeFishPricing(
  getAllowedFishData(req.body)
);

    if (Object.keys(updateData).length === 0 && !req.file) {
      return res.status(400).json({
        success: false,
        message: "No update data provided.",
      });
    }

    if (
      Object.hasOwn(updateData, "fishCategory") &&
      updateData.fishCategory
    ) {
      const isValid = await validateFishCategory(
        updateData.fishCategory
      );

      if (!isValid) {
        return res.status(400).json({
          success: false,
          message: "Invalid fish category selected.",
        });
      }
    }

    const existingFish = await Fish.findById(id);

    if (!existingFish) {
      return res.status(404).json({
        success: false,
        message: "Fish not found.",
      });
    }

    let uploadedImage = null;

    // Upload new image if provided
    if (req.file) {
      uploadedImage = await uploadToCloudinary(req.file.buffer);

      updateData.imageUrl = uploadedImage.secure_url;
      updateData.cloudinaryPublicId = uploadedImage.public_id;
    }

    const updatedFish = await Fish.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).populate("fishCategory", "name imageUrl");

    // Delete old image only after database update succeeds
    if (uploadedImage && existingFish.cloudinaryPublicId) {
      try {
        await cloudinary.uploader.destroy(
          existingFish.cloudinaryPublicId
        );
      } catch (deleteError) {
        console.error("Old image deletion failed:", deleteError);
      }
    }

    res.status(200).json({
      success: true,
      message: "Fish updated successfully.",
      data: updatedFish,
    });
  } catch (error) {
    console.error("Update fish error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update fish.",
      error: error.message,
    });
  }
};


// DELETE fish
export const deleteFish = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid fish ID",
      });
    }

    const fish = await Fish.findByIdAndDelete(id);

    if (!fish) {
      return res.status(404).json({
        success: false,
        message: "Fish not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Fish deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};