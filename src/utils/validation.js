const validator = require("validator");

// ------------------ SIGNUP VALIDATION ------------------
const validateSignUpData = (req) => {
  const { firstName, Email, passward } = req.body;

  if (!firstName || firstName.trim().length < 3) {
    throw new Error("First name must be at least 3 characters!");
  }

  if (!Email || !validator.isEmail(Email)) {
    throw new Error("Email is not valid!");
  }

  if (!passward || !validator.isStrongPassword(passward)) {
    throw new Error("Please enter a strong password!");
  }

  return true;
};

// ------------------ PROFILE EDIT VALIDATION ------------------
const validateEditProfileData = (req) => {
  const allowedEditFields = ["firstName", "lastName", "Age", "about", "photoUrl", "Gender"];
  const bodyFields = Object.keys(req.body);

  const isAllowed = bodyFields.every((field) => allowedEditFields.includes(field));

  if (!isAllowed) {
    throw new Error("Invalid fields in profile update");
  }

  return true;
};

module.exports = {
  validateSignUpData,
  validateEditProfileData,
};
