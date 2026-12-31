import dotenv from "dotenv";
import cloudinary from "cloudinary";
import { fileURLToPath } from "url";

dotenv.config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
});

const cloud = cloudinary.v2;

cloud.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log("Cloudinary Config Check:", {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key_loaded: Boolean(process.env.CLOUDINARY_API_KEY),
  api_secret_loaded: Boolean(process.env.CLOUDINARY_API_SECRET),
});

export default cloud;