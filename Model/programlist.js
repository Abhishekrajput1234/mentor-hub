const mongoose = require("mongoose");

const programlistschema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, required: true },
  status: { type: String, required: true }
});

module.exports = mongoose.model("Programlist", programlistschema);
