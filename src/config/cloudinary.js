import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.js';

cloudinary.config({
  cloud_name: env.cloudinaryName,
  api_key: env.cloudinaryKey,
  api_secret: env.cloudinarySecret,
});

function getImageUrl(publicId, options = {}) {
  return cloudinary.url(publicId, options);
}

const imageUrl = getImageUrl('cld-sample', {
  width: 500,
  height: 500,
  crop: 'fill'
});

console.log(imageUrl);

export default cloudinary;
