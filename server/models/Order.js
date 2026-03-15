const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  userId: String,
  name: String,
  address: String,

  items: [
    {
      bookId: String,
      title: String,
      price: Number,
      qty: Number
    }
  ],

  amount: Number,
  paymentId: String,

  status: {
    type: String,
    default: "CONFIRMED"   // SUCCESS → CONFIRMED → CANCELLED
  }

}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);