const {Product} = require("../models/Product.js");
const cloudinary = require('cloudinary').v2;
const {UploadedImage} = require('../models/uploadedimage.js')
const dotenv =  require('dotenv');
const streamifier = require('streamifier'); 
const multer = require('multer');
const { default: mongoose } = require("mongoose");



cloudinary.config({
  cloud_name: process.env.CLOUDINARY_URL.split('@')[1],
  api_key: process.env.CLOUDINARY_URL.split('//')[1].split(':')[0],
  api_secret: process.env.CLOUDINARY_URL.split(':')[2].split('@')[0]
});
const storage = multer.memoryStorage();
const upload = multer({ storage });

const createProduct = async (req, res) => {

  try {

const user = req.user
    const {
      name,
      description,
      price,
      category,
     
    
      stock_quantity,
      unit,
    
    } = req.body;

    if (!name || !price || !category ||!description ||!stock_quantity|| !unit) {
        console.log()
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
      category,
      seller:user._id,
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
    res.status(500).json({ msg: "Server error" });
  }

};


const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("seller", "role phone_number profile_image_url email");
    res.status(200).json({ count: products.length, products });
  } catch (err) {
       console.log(err)
    res.status(500).json({ msg: "Server error" });
  }
};


const getProductById = async (req, res) => {
  
  try {
    const product = await Product.findById(req.params.id)
      .populate("seller", "role phone_number profile_image_url email ");

    if (!product) return res.status(404).json({ msg: "Product not found" });
    res.status(200).json(product);
  } catch (err) {
    console.log(err)
    res.status(500).json({ msg: "Server error" });
  }
};


const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!product) return res.status(404).json({ msg: "Product not found" });
    res.status(200).json({ msg: "✅ Product updated successfully", product });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};


const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    res.status(200).json({ msg: "🗑️ Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};


const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.id });
    res.status(200).json({ count: products.length, products });
  }
   catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const getProductsBySeller = async (req, res) => {
  try {
    const products = await Product.find({ seller: mongoose.Types.ObjectId(req.params.id) });
    res.status(200).json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getProductsBySeller,
  
  upload
};
