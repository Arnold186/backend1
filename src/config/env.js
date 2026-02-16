import dotenv from 'dotenv';

dotenv.config();

export const env = {
    cloudinaryName: process.env.CLOUDINARY_CLOUD_NAME,
    cloudinaryKey: process.env.CLOUDINARY_API_KEY,
    cloudinarySecret: process.env.CLOUDINARY_API_SECRET,
};
