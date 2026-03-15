const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    // ⭐ Admin / User role
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },

    // ⭐ OTP for email verification
    otp: {
      type: Number,
      default: null
    },

    // ⭐ Email verified or not
    verified: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
