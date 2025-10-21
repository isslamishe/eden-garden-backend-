const express = require("express");
const { User } = require("../models/User.js");
const {ShowUsers ,DeleteUser ,UpdateUser, ShowUserById,AddUser} = require('../controler/userController.js')
const router = express.Router();

router.post("/add-user", AddUser);

router.get("/users", ShowUsers);

router.put("/users/:id",UpdateUser);


router.delete("/users/:id", DeleteUser);

router.get("/users/:id", ShowUserById);








module.exports = router;
