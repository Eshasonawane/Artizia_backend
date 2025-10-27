import { Router } from "express";
import { createProductWithUpload, deleteProduct, getProduct, listProducts, updateProductWithUpload } from "../controllers/productController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/", listProducts);
router.get("/:id", getProduct);

router.post("/", requireAuth, requireRole("seller", "admin"), ...createProductWithUpload);
router.put("/:id", requireAuth, requireRole("seller", "admin"), ...updateProductWithUpload);
router.delete("/:id", requireAuth, requireRole("seller", "admin"), deleteProduct);

export default router;


