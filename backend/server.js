const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());

/* ================= DATABASE ================= */
mongoose.connect("mongodb://127.0.0.1:27017/coffeeDB")
.then(() => console.log("DB connected locally ✅"))
.catch(err => console.log("DB Error:", err));

/* ================= USER MODEL ================= */
const UserSchema = new mongoose.Schema({
name: String,
email: String,
password: String
});

const User = mongoose.model("User", UserSchema);

/* ================= ROUTES ================= */

// Test route
app.get("/", (req, res) => {
res.send("Backend running 🚀");
});

/* ===== REGISTER ===== */
app.post("/register", async (req, res) => {
try {
console.log("REGISTER BODY:", req.body);

const { name, email, password } = req.body;

if (!name || !email || !password) {
  return res.json({ message: "All fields required ❌" });
}

const existingUser = await User.findOne({ email });
if (existingUser) {
  return res.json({ message: "User already exists ❌" });
}

const hashedPassword = await bcrypt.hash(password, 10);

const newUser = new User({
  name,
  email,
  password: hashedPassword
});

await newUser.save();

res.json({ message: "User registered successfully ✅" });

} catch (err) {
console.log("REGISTER ERROR:", err);
res.status(500).json({ message: "Server error ❌" });
}
});

/* ===== LOGIN ===== */
app.post("/login", async (req, res) => {
try {
console.log("LOGIN BODY:", req.body);

const { email, password } = req.body;

if (!email || !password) {
  return res.json({ message: "Missing fields ❌" });
}

const user = await User.findOne({ email });

console.log("USER FROM DB:", user);

if (!user) {
  return res.json({ message: "User not found ❌" });
}

if (!user.password) {
  return res.json({ message: "Password not saved ❌" });
}

const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
  return res.json({ message: "Wrong password ❌" });
}

res.json({ message: "Login successful ✅" });

} catch (err) {
console.log("LOGIN ERROR:", err);
res.status(500).json({ message: "Server error ❌" });
}
});

/* ================= SERVER ================= */
app.listen(5000, () => {
console.log("Server started on port 5000 🚀");
});
