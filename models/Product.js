const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type:String, enum:['seeds' ,'fertilizers','tools','equipment','pesticides','corp'] , required:true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  stock_quantity: { type: Number, default: 0 },
  unit: { type: String, required: true },
  product_images:{type:[String] , required: true },
        
}, { timestamps: true });


const Product= mongoose.model("Product", ProductSchema)


module.exports = {Product};
