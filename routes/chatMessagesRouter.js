const express = require("express");
const {
  createChatMessage,
  getChatMessagesBySession,
  markMessageAsRead,
  getLastMessageBySession,
} = require('../controler/chatMessageController.js')




const router = express.Router();

router.post("/new-message", createChatMessage);

router.get("/show-mssages", getChatMessagesBySession);



//router.delete("/chatsession/:id", DeleteChatSession);

module.exports = router;
