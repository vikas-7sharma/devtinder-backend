const mongoose = require("mongoose");
const validator = require("validator"); // ⭐ REQUIRED

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 50,
    },
    lastName: {
      type: String,
    },
    Email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid Email: " + value);
        }
      },
    },
    passward: {
      type: String,
      required: true,
    },
    Age: {
      type: Number,
    },
    photoUrl: {
      type: String,
      default: "https://geographyandyou.com/images/user-profile.png",
      validate(value) {
        if (value && !validator.isURL(value)) {
          throw new Error("Invalid Photo URL: " + value);
        }
      },
    },
    about: {
      type: String,
    },
    Gender: {
      type: String,
      validate(value) {
        if (value && !["male", "female", "others"].includes(value)) {
          throw new Error("Gender data is not valid");
        }
      },
    },
  },
  { timestamps: true }
);

// Compound index for fast searching
userSchema.index({ firstName: 1, lastName: 1 });

module.exports = mongoose.model("User", userSchema);
