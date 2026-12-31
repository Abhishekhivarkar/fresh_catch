
import mongoose from "mongoose";
import Fish from "../models/Fish.js";

const allowedCutStyles = [
  "Curry Cut",
  "Fry Slices",
  "Whole Cleaned",
  "Boneless / Fillet",
];


export const validateOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty or invalid.",
      });
    }

    for (const item of items) {
      if (
        !mongoose.Types.ObjectId.isValid(item.fishId) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        !Number.isInteger(item.portionWeightGrams) ||
        item.portionWeightGrams < 1 ||
        !allowedCutStyles.includes(item.cutStyle)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid order item.",
        });
      }
    }

    const fishIds = items.map((item) => item.fishId);

    const fishList = await Fish.find({
      _id: { $in: fishIds },
    });

    if (fishList.length !== new Set(fishIds).size) {
      return res.status(400).json({
        success: false,
        message: "Some fish are no longer available.",
      });
    }

    const verifiedItems = [];

    for (const item of items) {
      const fish = fishList.find(
        (fish) => fish._id.toString() === item.fishId
      );

      if (!fish.inStock) {
        return res.status(409).json({
          success: false,
          message: `${fish.name} is currently out of stock.`,
        });
      }

      const pricePerKg =
        Number(fish.pricePerKg) ||
        (fish.unit === "500g"
          ? Number(fish.price) * 2
          : Number(fish.price));

      const subtotal =
        (pricePerKg * item.portionWeightGrams * item.quantity) / 1000;

      verifiedItems.push({
        fishId: fish._id,
        name: fish.name,
        pricePerKg,
        portionWeightGrams: item.portionWeightGrams,
        totalWeightGrams: item.portionWeightGrams * item.quantity,
        quantity: item.quantity,
        cutStyle: item.cutStyle,
        subtotal,
      });
    }

    const total = verifiedItems.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );

    return res.status(200).json({
      success: true,
      message: "Order verified successfully.",
      data: {
        items: verifiedItems,
        total: Number(total.toFixed(2)),
        totalItems: verifiedItems.reduce(
          (sum, item) => sum + item.quantity,
          0
        ),
      },
    });
  } catch (error) {
    console.error("Order validation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to validate order.",
    });
  }
};

