const mongoose = require("mongoose");

const schema = new mongoose.Schema({

  name: String,
  program: String,
  amount: Number,
  status: String

});

module.exports = mongoose.model("Data", schema);