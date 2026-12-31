
import FishCategory from "../models/FishCategory.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

// GET ALL CATEGORIES
export const getAllCategories = async (req, res) => {
  try {
    const categories = await FishCategory.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// CREATE CATEGORY

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Category image is required.",
      });
    }

    const normalizedName = name.trim();

    const existingCategory = await FishCategory.findOne({
      name: {
        $regex: `^${normalizedName}$`,
        $options: "i",
      },
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category already exists.",
      });
    }

    // Upload image to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "fresh-catch/categories",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            console.error("Cloudinary Upload Error:", error);
            return reject(error);
          }

          resolve(result);
        }
      );

      streamifier
        .createReadStream(req.file.buffer)
        .pipe(uploadStream);
    });

    // Save category in MongoDB
    const category = await FishCategory.create({
      name: normalizedName,
      imageUrl: uploadResult.secure_url,
      cloudinaryPublicId: uploadResult.public_id,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully.",
      data: category,
    });

  } catch (error) {
    console.error("Category creation error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to create category.",
    });
  }
};


// DELETE CATEGORY
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await FishCategory.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const result = await cloudinary.uploader.destroy(
      category.cloudinaryPublicId
    );

    if (result.result !== "ok" && result.result !== "not found") {
      return res.status(502).json({
        success: false,
        message: "Unable to delete category image.",
      });
    }

    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (error) {
    console.error("Category deletion error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete category.",
    });
  }
};
