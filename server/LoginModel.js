const mongoose = require("mongoose");

let loginSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },




})

module.exports = mongoose.model("logins", loginSchema);