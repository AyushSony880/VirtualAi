import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
const uploadOnCloudinary = async (filePath) => {
  cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
  });
  try {
    const uploadResult = await cloudinary.uploader.upload(filePath, {
      invalidate: true,
    });
    fs.unlinkSync(filePath);
    return uploadResult.secure_url;
  } catch (error) {
    console.error("Upload failed:", error);
    throw new Error("Cloudinary upload failed");
  }
};

export default uploadOnCloudinary;
