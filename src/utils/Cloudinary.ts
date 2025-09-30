import { v2 as cloudinary, UploadApiErrorResponse, UploadApiResponse } from 'cloudinary';
import multer from 'multer';
import { Request, Response, NextFunction } from 'express';

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dzu6yhrx4',
  api_key: process.env.CLOUDINARY_API_KEY || '896987324758448',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'yd_mt7d3-ZCn7sb_ELcD5o8PnPk',
});

// Multer memory storage
export const upload = multer({ storage: multer.memoryStorage() });

// Upload handler
export const uploadToCloudinary = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const file = req.file;

  try {
    const result: UploadApiResponse = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'auctions' },
        (error: UploadApiErrorResponse | undefined, result: UploadApiResponse | undefined) => {
          if (error) reject(error);
          else if (result) resolve(result);
          else reject(new Error('Unknown Cloudinary error'));
        }
      );

      stream.end(file.buffer);
    });

    // Save Cloudinary URL to request body for controller
    req.body.imageUrl = result.secure_url;
    next();
  } catch (error) {
    res.status(500).json({ error: 'Image upload failed', details: error });
  }
};
