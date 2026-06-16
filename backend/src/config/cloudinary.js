import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

// Load env variables just in case this config is imported in isolation
dotenv.config();

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_SECRET_KEY, CLOUDINARY_API_SECRET } = process.env;

const cloudName = CLOUDINARY_CLOUD_NAME;
const apiKey = CLOUDINARY_API_KEY;
const apiSecret = CLOUDINARY_API_SECRET || CLOUDINARY_SECRET_KEY;

const requiredCloudinaryVars = [cloudName, apiKey, apiSecret];
const allCloudinaryVarsPresent = requiredCloudinaryVars.every((var_) => var_ && var_.trim() !== '');

if (allCloudinaryVarsPresent) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
  });
  console.log(`\x1b[34m[Cloudinary Configured]: Cloud Name: ${cloudName}\x1b[0m`);
} else {
  console.warn(`\x1b[33m[Cloudinary Warning]: Missing required environment variables. Cloudinary service will not be available.\x1b[0m`);
}

export default cloudinary;
