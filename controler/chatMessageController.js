const { default: mongoose } = require("mongoose");
const {ChatMessage} = require("../models/chatMessages");
const {ChatSession} = require("../models/chatSession");


const createChatMessage = async (req, res) => {
  try {
    const { chat_session_id, message, is_user, related_scan_id } = req.body;
    const user_id = req.user?._id || req.user; 

    if (!chat_session_id || !message) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

   
    const session = await ChatSession.findById(chat_session_id);
    if (!session) {
      return res.status(404).json({ msg: "Chat session not found" });
    }

    const newMessage = new ChatMessage({
      user_id,
      chat_session_id,
      message,
      is_user: is_user ?? true,
      related_scan_id,
    });

    await newMessage.save();

    res.status(201).json({
      msg: "💬 Message sent successfully",
      message: newMessage,
    });
  } catch (err) {
    console.error("createChatMessage error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


const getChatMessagesBySession = async (req, res) => {
  try {
    const { chat_session_id } = req.params;
    const user = req.user
    
    if (!mongoose.Types.ObjectId.isValid(chat_session_id)) {
      return res.status(400).json({ msg: "Invalid session ID" });
    }

    const ownedSession = await ChatSession.find({_id:mongoose.Types.ObjectId(chat_session_id) ,user_id:user._id})
    if(!ownedSession) return res.status(400).json({msg:'you dont have this session'})

    const messages = await ChatMessage.find({ chat_session_id }).select('is_user message chat_session_id')
      .populate("user_id", "name email")
      .sort({ timestamp: 1 })
      .lean();

    res.status(200).json({
      msg: "Messages fetched successfully",
      messages,
    });
  } catch (err) {
    console.error("getChatMessagesBySession error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};


const markMessageAsRead = async (req, res) => {
  try {
    const { message_id } = req.params;

    const updated = await ChatMessage.findByIdAndUpdate(
      message_id,
      { is_read: true },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "Message not found" });
    }

    res.status(200).json({
      msg: "Message marked as read",
      message: updated,
    });
  } catch (err) {
    console.error("markMessageAsRead error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};





const getLastMessageBySession = async (req, res) => {
  try {
    const { chat_session_id } = req.params;

    const lastMessage = await ChatMessage.findOne({ chat_session_id })
      .sort({ timestamp: -1 })
      .populate("user_id", "name email")
      .lean();

    if (!lastMessage) {
      return res.status(404).json({ msg: "No messages found" });
    }

    res.status(200).json({
      msg: "Last message fetched successfully",
      lastMessage,
    });
  } catch (err) {
    console.error("getLastMessageBySession error:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

module.exports = {
  createChatMessage,
  getChatMessagesBySession,
  markMessageAsRead,
  getLastMessageBySession,
};
