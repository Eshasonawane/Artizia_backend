import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { config } from "../config.js";

function createToken(user) {
	return jwt.sign({ id: user._id, role: user.role }, config.jwSecret, { expiresIn: "7d" });
}

export async function register(req, res) {
	try {
		const { username, email, password, role } = req.body;
		if (!username || !email || !password) {
			return res.status(400).json({ message: "Missing required fields" });
		}
		const exists = await User.findOne({ email });
		if (exists) return res.status(409).json({ message: "Email already registered" });
		const user = await User.create({ username, email, password, role: role || "buyer" });
		const token = createToken(user);
		return res.status(201).json({ token, user: { id: user._id, username: user.username, role: user.role, email: user.email } });
	} catch (err) {
		return res.status(500).json({ message: "Registration failed" });
	}
}

export async function login(req, res) {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: "Invalid credentials" });
		const ok = await user.comparePassword(password);
		if (!ok) return res.status(401).json({ message: "Invalid credentials" });
		const token = createToken(user);
		return res.json({ token, user: { id: user._id, username: user.username, role: user.role, email: user.email } });
	} catch (err) {
		return res.status(500).json({ message: "Login failed" });
	}
}


