const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas Connected Successfully");
  })
  .catch((err) => {
    console.error("MongoDB Atlas connection error:", err.message);
    process.exit(1);
  });

module.exports = mongoose;
