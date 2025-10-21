const mongoose = require("mongoose");

const uploadedimageSchema = new mongoose.Schema({
image:{
    data:Buffer ,
    contentType: String
} ,
url:{type:String },
type:{type:String ,  enum: ["post", "profileimage", "productimage"],
    default: "post"
},
userId:{type :String ,ref:'User'}
 
}, { timestamps: true });

const UploadedImage =  mongoose.model("uploadedImage", uploadedimageSchema);

module.exports = {UploadedImage}
