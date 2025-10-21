const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");
const fs = require("fs");
const hpp = require("hpp");
const dotenv = require("dotenv");
const https = require("https");
const cloudinary = require('cloudinary').v2;
const { connectToDB } = require("./config/db.js");
const UsersRouter = require("./routes/userManagment.js");
const authRouter = require("./routes/authRouter.js");

const chatMessagesRouter = require("./routes/chatMessagesRouter.js");
const uploadsRouter = require('./routes/uploadesRouter.js')
const productRouter = require('./routes/productRouter.js')
const chatSessionRouter = require('./routes/chatSessionRouter.js')
const { AuthCheck } = require("./middelsware/auth.js");

dotenv.config();


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_URL.split('@')[1],
  api_key: process.env.CLOUDINARY_URL.split('//')[1].split(':')[0],
  api_secret: process.env.CLOUDINARY_URL.split(':')[2].split('@')[0]
});
const app = express();


app.use(cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500",'http://localhost:3000'],
}));


console.log('Cloudinary config:', JSON.stringify(cloudinary.config(), null, 2))


app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(hpp());
app.use(express.json());


connectToDB();

app.use("/api",AuthCheck, UsersRouter);
app.use('/auth',authRouter)

app.use("/uploads",AuthCheck, uploadsRouter);
app.use("/products",AuthCheck, productRouter);

app.use("/chatsessions",AuthCheck, chatSessionRouter);


const options = {
  key: fs.readFileSync("./cert/key.pem"),
  cert: fs.readFileSync("./cert/cert.pem"),
};

https.createServer(options, app).listen(process.env.PORT || 5000, () => {
  console.log(`✅ Server running on https://localhost:${process.env.PORT || 5000}`);
});
