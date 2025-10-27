import { Product } from "../models/Product.js";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { config } from "../config.js";

cloudinary.config({
	cloud_name: config.cloudinary.cloudName,
	api_key: config.cloudinary.apiKey,
	api_secret: config.cloudinary.apiSecret,
});

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

export async function listProducts(req, res) {
	const items = await Product.find().sort({ createdAt: -1 });
	return res.json(items);
}

export async function getProduct(req, res) {
	const product = await Product.findById(req.params.id);
	if (!product) return res.status(404).json({ message: "Not found" });
	return res.json(product);
}

export const createProductWithUpload = [
	upload.single('image'),
	async (req, res) => {
		try {
			const { name, description, price } = req.body;
			let image = '';
			if (req.file) {
				const result = await new Promise((resolve, reject) => {
					const stream = cloudinary.uploader.upload_stream(
						{ folder: 'makerstown/products' },
						(error, result) => {
							if (error) reject(error);
							else resolve(result);
						}
					);
					stream.end(req.file.buffer);
				});
				image = result.secure_url;
			}
			const product = await Product.create({ name, description, price, image, sellerId: req.user.id });
			return res.status(201).json(product);
		} catch (e) {
			console.error('Error creating product:', e);
			return res.status(400).json({ message: "Invalid data" });
		}
	}
];

export const updateProductWithUpload = [
	upload.single('image'),
	async (req, res) => {
		const product = await Product.findById(req.params.id);
		if (!product) return res.status(404).json({ message: "Not found" });
		if (product.sellerId.toString() !== req.user.id && req.user.role !== "admin") {
			return res.status(403).json({ message: "Forbidden" });
		}
		const { name, description, price } = req.body;
		product.name = name ?? product.name;
		product.description = description ?? product.description;
		product.price = price ?? product.price;
		if (req.file) {
			const result = await new Promise((resolve, reject) => {
				const stream = cloudinary.uploader.upload_stream(
					{ folder: 'makerstown/products' },
					(error, result) => {
						if (error) reject(error);
						else resolve(result);
					}
				);
				stream.end(req.file.buffer);
			});
			product.image = result.secure_url;
		}
		await product.save();
		return res.json(product);
	}
];

export async function deleteProduct(req, res) {
	const product = await Product.findById(req.params.id);
	if (!product) return res.status(404).json({ message: "Not found" });
	if (product.sellerId.toString() !== req.user.id && req.user.role !== "admin") {
		return res.status(403).json({ message: "Forbidden" });
	}
	await product.deleteOne();
	return res.json({ message: "Deleted" });
}


