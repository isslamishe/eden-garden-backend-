const express = require("express");
const router = express.Router();
const { ProfileImageUpdater , upload } = require("../controler/uploadesController");

router.post("/updateprofileimage", upload.single("image"), ProfileImageUpdater);

module.exports = router;
