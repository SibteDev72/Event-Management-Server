const UserModel = require("../models/UsersSchema");
const jsonwebtoken = require("jsonwebtoken");
const bcrypt = require("bcrypt");

module.exports = {
  signUp: (req, res) => {
    UserModel.create(req.body)
      .then(() => {
        res.json({ status: "User Added In MongoDB" });
        // res.json({ status: "User Added In MongoDB", data: req.body });
      })
      .catch((err) => {
        res.json({ status: `Something went Wrong !!! ${err}` });
      });
  },
  logIn: (req, res) => {
    UserModel.findOne({ email: req.body.email })
      .then((data) => {
        if (!data) {
          return res.json({ status: "User not found" });
        }
        const token = jsonwebtoken.sign(
          { id: data._id },
          req.app.get("secretKey"),
          { expiresIn: "1h" }
        );
        const password = bcrypt.compareSync(req.body.password, data.password);
        res.json({
          status: "User info",
          user: data,
          token: token,
          password: password,
        });
      })
      .catch((err) => {
        res.json({ status: `Something went wrong !!! ${err}` });
      });
  },
};
