const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config()


  const connectToDB = async () =>
 {

  mongoose.connect(process.env.MONGO_LINK,
 {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).
then(()=>console.log('Connected perfectly🥷')).
catch((err)=>console.log('There is an err while connecting to DB is ',err))

}
module.exports = {connectToDB}

