import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import { config } from "./config.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import adminRoutes from "./routes/admin.js";
import reviewRoutes from "./routes/reviews.js";
import { Product } from "./models/Product.js";
import { Review } from "./models/Review.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
// Static file serving removed since images are now on Cloudinary

app.get("/api/health", (req, res) => {
	res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reviews", reviewRoutes);

async function start() {
	try {
		await mongoose.connect(config.mongoUri);

		// Seed minimal sample data on empty collections
		const productCount = await Product.countDocuments();
		const reviewCount = await Review.countDocuments();
		if (productCount === 0) {
			await Product.insertMany([
				{ name: "Handwoven Basket", description: "Natural fibers, perfect for decor or storage.", price: 35, image: "https://via.placeholder.com/400x300/cccccc/000000?text=Handwoven+Basket", sellerId: new mongoose.Types.ObjectId() },
				{ name: "Ceramic Mug", description: "Wheel-thrown stoneware with matte glaze.", price: 24, image: "https://via.placeholder.com/400x300/cccccc/000000?text=Ceramic+Mug", sellerId: new mongoose.Types.ObjectId() },
				{ name: "Macrame Wall Hanging", description: "Hand-knotted cotton rope, boho style.", price: 48, image: "https://via.placeholder.com/400x300/cccccc/000000?text=Macrame+Wall+Hanging", sellerId: new mongoose.Types.ObjectId() },
			]);
		}
		if (reviewCount === 0) {
			const sampleProducts = await Product.find().limit(3);
			await Review.insertMany([
				{ productId: sampleProducts[0]._id, userId: new mongoose.Types.ObjectId(), rating: 5, comment: "Beautifully crafted, love the texture!", authorName: "Aarav" },
				{ productId: sampleProducts[1]._id, userId: new mongoose.Types.ObjectId(), rating: 4, comment: "Great mug, keeps coffee warm.", authorName: "Maya" },
				{ productId: sampleProducts[2]._id, userId: new mongoose.Types.ObjectId(), rating: 5, comment: "Looks amazing in my living room!", authorName: "Leo" },
			]);
		}

		app.listen(config.port, () => {
			console.log(`Server running on http://localhost:${config.port}`);
		});
	} catch (err) {
		console.error("Failed to start server:", err);
		process.exit(1);
	}
}

start();


