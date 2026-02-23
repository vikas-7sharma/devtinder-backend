const mongoose = require("mongoose");
const connectDB = async() => {
    await mongoose.connect(
"mongodb+srv://vikas7sharmaa_db_user:7iK7rlAsHtoIPNZX@cluster0.tq15v0t.mongodb.net/devtinder"
);
};

module.exports = connectDB;
