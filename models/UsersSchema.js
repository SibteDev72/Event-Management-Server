const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const saltAround = 10;

const { Schema } = mongoose;

const UserSchema = new Schema(
  {
    fullName: {
      type: String,
      default: "None",
      unique: false,
    },
    email: {
      type: String,
      default: "None",
      unique: true,
    },
    password: {
      type: String,
      default: "None",
      unique: false,
    },
  },
  { timestamps: true }
);

UserSchema.pre("save", function (next) {
  this.password = bcrypt.hashSync(this.password, saltAround);
  next();
});

const UserModel = mongoose.model("User", UserSchema);
module.exports = UserModel;
