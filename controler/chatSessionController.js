const { default: mongoose } = require('mongoose');
const {ChatSession} = require('../models/chatSession')



const ShowUserChatSessions = async (req ,res)=>{
    
      try {
        const user = req.user
       const ChatSessions = await ChatSession.find({user_id:new mongoose.Types.ObjectId(user._id)}).lean()
       
        res.status(201).json({ msg: "Getting Chat Sessions successfully", ChatSessions:ChatSessions });
      } catch (err) {
        console.log(err)
        res.status(400).json({ msg: "Error getting Chat Sessions" });
      }
   
}

const AddChatSession = async (req ,res)=>{
    
      try {
        const user = req.user
        const sessionData = req.body


        const newSession = new ChatSession({
            user_id:user._id,
            title:sessionData.msg
              
        });


        await newSession.save();
        const { _id, title } =  newSession.toObject();

        res.status(201).json({ msg: "session added successfully", newSession:{ _id, title } });
      } catch (err) {
        console.log(err)
        res.status(400).json({ msg: "Error adding session"});
      }
   
}


const DeleteChatSession = async (req , res)=>{
    
      try {
      const user = req.user
      const chatSession = req.params.id
      
      await ChatSession.findByIdAndDelete(chatSession._id)
      
      


      res.status(201).json({ msg: "chat Session deleted successfully" });
      } catch (err) {
      res.status(400).json({ msg: "Error deleting chat Session" });
      }
   
}

const UpdateChatSession = async (req , res)=>{
    
      try {
      
      const chatSessionId = req.params.id
       const UpdatedData = req.body

     await ChatSession.findByIdAndUpdate(chatSessionId ,UpdatedData, {new:true})
      res.status(201).json({ msg: "Chat Session updated successfully" });
      } catch (err) {
        res.status(400).json({ msg: "Error updated Chat Session" });
      }
   
}




module.exports = {DeleteChatSession ,ShowUserChatSessions ,UpdateChatSession ,AddChatSession}