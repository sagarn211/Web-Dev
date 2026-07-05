const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/attendanceDB";

async function seed() {
	await mongoose.connect(MONGO);
	const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
	const adminPass = process.env.ADMIN_PASS || "admin123";

	const hashed = await bcrypt.hash(adminPass, 10);
	try {
		const user = new User({ name: "Admin", email: adminEmail, password: hashed, role: "admin" });
		await user.save();
		console.log("Admin user created:", adminEmail, "pass:", adminPass);
	} catch (err) {
		console.log("Admin exists or error:", err.message);
	}
	process.exit(0);
}

seed();
