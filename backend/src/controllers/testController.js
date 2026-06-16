import TestItem from '../models/testModel.js';
import cloudinary from '../config/cloudinary.js';

// Health Check API
// @route   GET /api/test/health
export const getHealth = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend is up and running!',
    timestamp: new Date(),
    env: process.env.NODE_ENV || 'development',
  });
};

// Get all test items from MongoDB
// @route   GET /api/test/items
export const getTestItems = async (req, res, next) => {
  try {
    const items = await TestItem.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// Create a new test item in MongoDB
// @route   POST /api/test/items
export const createTestItem = async (req, res, next) => {
  try {
    const { title, description, imageUrl } = req.body;

    if (!title || !description) {
      res.status(400);
      throw new Error('Please provide both title and description');
    }

    const item = await TestItem.create({
      title,
      description,
      imageUrl: imageUrl || '',
    });

    res.status(201).json({
      success: true,
      message: 'Item created successfully in MongoDB!',
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// Upload an image to Cloudinary and return URL
// @route   POST /api/test/upload
export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error('Please upload an image file');
    }

    // Helper function to upload buffer stream to Cloudinary
    const streamUpload = (fileBuffer) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'demo_internship' },
          (error, result) => {
            if (result) {
              resolve(result);
            } else {
              reject(error);
            }
          }
        );
        stream.write(fileBuffer);
        stream.end();
      });
    };

    const result = await streamUpload(req.file.buffer);

    res.status(200).json({
      success: true,
      message: 'Image uploaded successfully to Cloudinary!',
      imageUrl: result.secure_url,
      publicId: result.public_id,
      dimensions: `${result.width}x${result.height}`,
    });
  } catch (error) {
    next(error);
  }
};
