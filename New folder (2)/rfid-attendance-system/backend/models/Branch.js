const mongoose = require("mongoose");

const branchSchema = new mongoose.Schema({
  name: String,
  sections: [String]
});

module.exports = mongoose.model("Branch", branchSchema);