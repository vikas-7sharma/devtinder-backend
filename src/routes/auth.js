const express = require("express");
const authRouter = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "DEV@Tinder$790";  // SAME SECRET EVERYWHERE

authRouter.post("/signup", async (req, res) => {
  try {
    const { firstName, Email, passward } = req.body;

    if (!firstName || !Email || !passward) {
      throw new Error("All fields are required");
    }

    const hashedPassword = await bcrypt.hash(passward, 10);

    const user = new User({
      ...req.body,
      passward: hashedPassword,
    });

    await user.save();
    res.send("User created successfully");
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { Email, passward } = req.body;

    const user = await User.findOne({ Email });
    if (!user) throw new Error("Invalid email or password");

    const isMatch = await bcrypt.compare(passward, user.passward);
    if (!isMatch) throw new Error("Invalid email or password");

    const token = jwt.sign({ _id: user._id }, JWT_SECRET);

    // 🔥 FIX: Add proper cookie settings
res.cookie("token", token, {
  httpOnly: true,
  sameSite: "lax",   // ⭐ correct for localhost
  secure: false,     // MUST be false (you are using HTTP)
  maxAge: 24 * 60 * 60 * 1000, // ⭐ ADD THIS (1 day persistence)
});




    res.send(user);
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// 🔥 NEW: LOGOUT ROUTE
authRouter.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.send("Logout successful");
});

module.exports = authRouter;
