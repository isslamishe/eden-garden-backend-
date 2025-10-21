const { User } = require("../models/User.js");
const cloudinary = require('cloudinary').v2;
const {UploadedImage} = require('../models/uploadedimage.js')
const dotenv =  require('dotenv');
const streamifier = require('streamifier'); 
const multer = require('multer');

dotenv.config()
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_URL.split('@')[1],
  api_key: process.env.CLOUDINARY_URL.split('//')[1].split(':')[0],
  api_secret: process.env.CLOUDINARY_URL.split(':')[2].split('@')[0]
});
const storage = multer.memoryStorage();
const upload = multer({ storage });

 



const ProfileImageUpdater = async (req, res ) =>{

  try {

   const user = req.user
 
   console.log(user)
    const file = req.file;
    if (!file) return res.status(400).json({ msg: 'No image provided' });

   
    const uploadResult = await cloudinary.uploader.upload_stream(
      { folder: 'my_app_uploads' },
     async (error, result) => {
        if (error) return res.status(500).json({ msg: 'Upload error', error });

  

        await User.findByIdAndUpdate(user._id, {profile_image_url:result.secure_url}, { new: true })
        
        const newUploadedImage = new UploadedImage({

          image:{
       data: req.file.buffer,
        contentType: req.file.mimetype
} ,
url:result.secure_url,
type:'profileimage',
userId:user._id

        })

await newUploadedImage.save()
     
        res.status(200).json({
          msg: 'Uploaded successfully ✅',
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );


    uploadResult.end(file.buffer);

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }


  
}

const ProductsimagesUploader = async (req, res ) =>{

  try {

const user = req.user
    const {
      name,
      description,
      price,
      category_id,
     
    
      stock_quantity,
      unit,
    
    } = req.body;

    if (!name || !price || !category_id ||!description ||!stock_quantity|| !unit) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ msg: "No images provided" });
    }

    const uploads = [];

    
    for (const file of req.files) {
      const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "my_app_uploads" },
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
    streamifier.createReadStream(file.buffer).pipe(stream);
  });
      
      
   
      const newImage = new UploadedImage({
        url: result.secure_url,
        public_id: result.public_id,
        userId: req.user?._id,
        type:'productimage',
        productId: req.body.productId,
      });
      await newImage.save();
      uploads.push(newImage.url);
    }

     const newProduct = new Product({
      name,
      description,
      price,
      category_id,
      seller_id:user._id,
      product_images:uploads,
      stock_quantity,
      unit,
    
    });

    await newProduct.save();

    res.status(200).json({
      msg: "✅ All images uploaded successfully",
      count: uploads.length,
      uploads,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }


  
}

module.exports = { ProfileImageUpdater ,ProductsimagesUploader , upload };
