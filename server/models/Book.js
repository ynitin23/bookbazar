const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({

  // ===============================
  // BOOK NAME
  // ===============================
  title: {
    type: String,
    required: true,
    trim: true
  },

  // ===============================
  // AUTHOR NAME
  // ===============================
  author: {
    type: String,
    required: true,
    trim: true
  },

  // ===============================
  // PRICE
  // ===============================
  price: {
    type: Number,
    required: true,
    min: 0
  },

  // ===============================
  // DESCRIPTION
  // ===============================
  description: {
    type: String,
    default: ""
  },

  // ===============================
  // IMAGE URL
  // ===============================
  image: {
    type: String,
    default: "https://via.placeholder.com/150"
  },

  // ===============================
  // STOCK
  // ===============================
  stock: {
    type: Number,
    default: 0,
    min: 0
  },

  // ===============================
  // AVAILABLE AUTO FROM STOCK
  // ===============================
  available: {
    type: Boolean,
    default: true
  },

  // ===============================
  // TAGS (category, genre etc.)
  // ===============================
  tags: {
    type: [String],
    default: []
  }

}, { timestamps: true });


// ===============================
// AUTO UPDATE AVAILABLE
// ===============================
BookSchema.pre("save", function(next) {
  this.available = this.stock > 0;
});

module.exports = mongoose.model("Book", BookSchema);