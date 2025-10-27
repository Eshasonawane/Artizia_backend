import { Review } from "../models/Review.js";

export async function listReviews(req, res) {
	const { productId } = req.query;
	const query = productId ? { productId } : {};
	const reviews = await Review.find(query).sort({ createdAt: -1 }).limit(20);
	return res.json(reviews);
}

export async function addReview(req, res) {
	try {
		const { productId, rating, comment } = req.body;
		const review = await Review.create({ productId, rating, comment, userId: req.user.id, authorName: req.currentUser?.username || "User" });
		return res.status(201).json(review);
	} catch (e) {
		return res.status(400).json({ message: "Invalid review" });
	}
}


