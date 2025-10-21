const express = require("express");
const router = express.Router();
const {
  DeleteChatSession,
  ShowUserChatSessions,
  UpdateChatSession,
  AddChatSession,
} = require("../controler/chatSessionController");

router.get("/", ShowUserChatSessions);

router.post("/", AddChatSession);

router.put("/:id", UpdateChatSession);

router.delete("/:id", DeleteChatSession);

module.exports = router;
