import { Router } from "express";
import { addReview, listReviews } from "../controllers/reviewController.js";
import { attachCurrentUser, requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", listReviews);
router.post("/", requireAuth, attachCurrentUser, addReview);

export default router;


