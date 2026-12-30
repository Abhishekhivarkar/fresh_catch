import mongoose from "mongoose";
import Fish from "../models/Fish.js";


const allowedFields = [
  "name",
  "subtitle",
  "localName",
  "category",
  "price",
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
// GET all fish
export const getAllFish = async (req, res) => {
  try {
    const fish = await Fish.find().sort({ createdAt: -1 });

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

    const fish = await Fish.findById(id);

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
    const fishData = getAllowedFishData(req.body);

    const fish = await Fish.create(fishData);

    res.status(201).json({
      success: true,
      message: "Fish created successfully",
      data: fish,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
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
        message: "Invalid fish ID",
      });
    }

    const updateData = getAllowedFishData(req.body);

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided.",
      });
    }

    const fish = await Fish.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!fish) {
      return res.status(404).json({
        success: false,
        message: "Fish not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Fish updated successfully",
      data: fish,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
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