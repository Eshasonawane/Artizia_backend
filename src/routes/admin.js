import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { deleteProductAdmin, deleteUser, getAllProducts, getAllUsers } from "../controllers/adminController.js";

const router = Router();

router.use(requireAuth, requireRole("admin"));

router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

router.get("/products", getAllProducts);
router.delete("/products/:id", deleteProductAdmin);

export default router;


