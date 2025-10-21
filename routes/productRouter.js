const express = require("express");
const router = express.Router();
const { upload,
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getProductsBySeller,
  } = require("../controler/productController");

router.post("/new-product", upload.array("images", 10), createProduct);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.get("/category/:id", getProductsByCategory);
router.get("/seller/:id", getProductsBySeller);








module.exports = router;
