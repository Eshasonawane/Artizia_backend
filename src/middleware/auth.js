import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { User } from "../models/User.js";

export function requireAuth(req, res, next) {
	const authHeader = req.headers.authorization || "";
	const token = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : null;
	if (!token) return res.status(401).json({ message: "No token provided" });
	try {
		const payload = jwt.verify(token, config.jwSecret);
		req.user = payload; // { id, role }
		return next();
	} catch (err) {
		return res.status(401).json({ message: "Invalid token" });
	}
}

export function requireRole(...roles) {
	return (req, res, next) => {
		if (!req.user) return res.status(401).json({ message: "Unauthorized" });
		if (!roles.includes(req.user.role)) {
			return res.status(403).json({ message: "Forbidden" });
		}
		next();
	};
}

export async function attachCurrentUser(req, res, next) {
	if (!req.user?.id) return next();
	try {
		const user = await User.findById(req.user.id).select("-password");
		req.currentUser = user;
		return next();
	} catch (e) {
		return next();
	}
}


