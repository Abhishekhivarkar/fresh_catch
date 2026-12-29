import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import Fish from "./models/Fish.js";

dotenv.config();

const fishData = [
  {
    name: "Surmai",
    subtitle: "Kingfish",
    localName: "Iswan / Visvan",
    category: "Sea Fish",
    price: 480,
    unit: "500g",
    emoji: "🐟",
    tag: "Bestseller",
    inStock: true,
  },
  {
    name: "Pomfret",
    subtitle: "Silver Pomfret",
    localName: "Paplet",
    category: "Sea Fish",
    price: 550,
    unit: "500g",
    emoji: "🐠",
    tag: "Fresh Catch",
    inStock: true,
  },
  {
    name: "Rawas",
    subtitle: "Indian Salmon",
    localName: "Rich in Omega-3",
    category: "Sea Fish",
    price: 460,
    unit: "500g",
    emoji: "🐡",
    tag: "Great for Fry",
    inStock: true,
  },
  {
    name: "Bangda",
    subtitle: "Mackerel",
    localName: "Whole / Cleaned",
    category: "Sea Fish",
    price: 180,
    unit: "500g",
    emoji: "🐟",
    tag: "Daily Value",
    inStock: true,
  },
  {
    name: "Rohu",
    subtitle: "Freshwater Classic",
    localName: "Curry Favorite",
    category: "Freshwater",
    price: 320,
    unit: "1kg",
    emoji: "🐠",
    tag: "Curry Favorite",
    inStock: true,
  },
  {
    name: "Katla",
    subtitle: "Freshwater Steak",
    localName: "Katla",
    category: "Freshwater",
    price: 340,
    unit: "1kg",
    emoji: "🐟",
    tag: "Limited",
    inStock: false,
  },
  {
    name: "Tiger Prawns",
    subtitle: "Cleaned & Deveined",
    localName: "Prawns",
    category: "Shellfish",
    price: 450,
    unit: "500g",
    emoji: "🦐",
    tag: "Chef Choice",
    inStock: true,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Existing fish records delete
    await Fish.deleteMany({});

    // Insert initial fish records
    await Fish.insertMany(fishData);

    console.log("7 fish records inserted successfully!");

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error("Seed failed:", error.message);

    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();