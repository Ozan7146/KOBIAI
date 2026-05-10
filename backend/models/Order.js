const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customer_name: String,
  total_amount: Number,
  status: String,
  created_at: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", orderSchema);