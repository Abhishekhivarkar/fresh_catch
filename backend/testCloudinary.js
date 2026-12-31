import cloudinary from "./config/cloudinary.js";
import fs from "fs";

const imagePath = "C:/Users/Abhishek/Downloads/Salmon.png";

try {
  const result = await cloudinary.uploader.upload(imagePath, {
    folder: "fresh-catch/test",
  });

  console.log("UPLOAD SUCCESS!");
  console.log("Image URL:", result.secure_url);
} catch (error) {
  console.log("UPLOAD FAILED:");
  console.dir(error, { depth: null });
}