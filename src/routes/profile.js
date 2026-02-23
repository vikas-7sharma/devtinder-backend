const express = require("express");
const profileRouter = express.Router();
const { userAuth } = require("../middlewares/auth");
const { validateEditProfileData } = require("../utils/validation");
const User = require("../models/user");

// ------------------ GET PROFILE ------------------
profileRouter.get("/", userAuth, async (req, res) => {
  try {
    res.send(req.user);
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

// ------------------ EDIT PROFILE ------------------
profileRouter.patch("/edit", userAuth, async (req, res) => {
  try {
    // Validate allowed fields
    validateEditProfileData(req);

    const loggedInUser = req.user;

    // Apply updates
    const updates = Object.keys(req.body);
    updates.forEach((field) => (loggedInUser[field] = req.body[field]));

    await loggedInUser.save();

    res.send({
      message: "Profile updated successfully",
      user: loggedInUser,
    });
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

module.exports = profileRouter;
