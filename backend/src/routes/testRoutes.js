import express from 'express';
import multer from 'multer';
import {
  getHealth,
  getTestItems,
  createTestItem,
  uploadImage,
} from '../controllers/testController.js';

const router = express.Router();

// Set up multer with memory storage to parse file uploads without writing to server disk
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // limit to 5MB
  },
  fileFilter: (req, file, cb) => {
    // accept image files only
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  },
});

// Define routes
router.get('/health', getHealth);
router.get('/items', getTestItems);
router.post('/items', createTestItem);
router.post('/upload', upload.single('image'), uploadImage);

export default router;
