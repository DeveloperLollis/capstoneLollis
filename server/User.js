const mongoose = require("mongoose");
let listSchema = new mongoose.Schema({
  dream: String,
  isActive: Boolean



})
const List = mongoose.model("List", listSchema)
module.exports = List

