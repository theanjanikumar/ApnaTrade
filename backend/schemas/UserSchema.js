const { Schema } = require("mongoose");

const UserSchema = new Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: false, // 🔐 SECURITY
    },
  },
  { timestamps: true }
);

module.exports = { UserSchema };
