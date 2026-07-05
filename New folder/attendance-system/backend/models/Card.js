const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const cardSchema = new Schema({
  uid: { type: String, required: true, unique: true },
  owner: { type: Schema.Types.ObjectId, ref: "User", default: null },
  assignedTo: { type: Schema.Types.ObjectId, ref: "User", default: null },
  active: { type: Boolean, default: true },
  metadata: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true });

module.exports = mongoose.model("Card", cardSchema);
