import { User } from "../models/User.js";
import { Product } from "../models/Product.js";

export async function getAllUsers(req, res) {
	const users = await User.find().select("-password").sort({ createdAt: -1 });
	return res.json(users);
}

export async function deleteUser(req, res) {
	const user = await User.findById(req.params.id);
	if (!user) return res.status(404).json({ message: "Not found" });
	await Product.deleteMany({ sellerId: user._id });
	await user.deleteOne();
	return res.json({ message: "User deleted" });
}

export async function getAllProducts(req, res) {
	const products = await Product.find().sort({ createdAt: -1 });
	return res.json(products);
}

export async function deleteProductAdmin(req, res) {
	const product = await Product.findById(req.params.id);
	if (!product) return res.status(404).json({ message: "Not found" });
	await product.deleteOne();
	return res.json({ message: "Product deleted" });
}


