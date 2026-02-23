const jwt = require("jsonwebtoken");
const User = require("../models/user");

const JWT_SECRET = "DEV@Tinder$790"; // MUST be same as login secret

const userAuth = async (req, res, next) => {
  
  try {
    // 1. Read token from cookies
    const { token } = req.cookies;

    // 2. If no token → not logged in
    if (!token) {
      return res.status(401).send("Please login");
    }

    // 3. Verify JWT token
    const decodedObj = jwt.verify(token, JWT_SECRET);

    // 4. Find user from DB using decoded _id
    const { _id } = decodedObj;
    const user = await User.findById(_id);

    if (!user) {
      return res.status(401).send("User not found");
    }

    // 5. Attach user to request (VERY IMPORTANT)
    req.user = user;

    // 6. Allow request to continue
    next();
  } catch (err) {
    res.status(401).send("Invalid Token");
  }
};

module.exports = { userAuth };
