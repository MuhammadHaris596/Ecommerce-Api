  const multer = require('multer');
  const cloudinary = require('cloudinary').v2;
  const { CloudinaryStorage } = require('multer-storage-cloudinary');

  require('dotenv').config();


  // Configure Cloudinary
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_Key,
    api_secret: process.env.CLOUDINARY_SECRET
  });

  // Configure multer-storage-cloudinary
  const storage = new CloudinaryStorage({
    cloudinary,
    params: {
      folder: 'Ecommerce_Api',
      allowedFormats: ['jpg', 'jpeg', 'png']   
    }
  });



  const upload = multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024 }     
  });


  module.exports = upload;

