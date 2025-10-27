import dotenv from "dotenv";

dotenv.config();

export const config = {
	port: process.env.PORT || 5000,
	mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/makerstown",
	jwSecret: process.env.JWT_SECRET || "supersecret",
	cloudinary: {
		cloudName: process.env.CLOUDINARY_CLOUD_NAME,
		apiKey: process.env.CLOUDINARY_API_KEY,
		apiSecret: process.env.CLOUDINARY_API_SECRET,
	},
};


