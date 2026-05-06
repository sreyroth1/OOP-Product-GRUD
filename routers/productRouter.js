import express from "express";
import {
    createProduct,
    getProductById,
    getAllProduct,
    updateProduct,
    deleteProduct
} from "../controllers/productController.js"

const router = express.Router();

router.post("/", createProduct);
router.get("/", getAllProduct);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;

