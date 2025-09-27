const express = require("express");
const UserRouter = express.Router();

const UserController = require("../controllers/User");

UserRouter.post("/signUp", UserController.signUp);
UserRouter.post("/logIn", UserController.logIn);

module.exports = UserRouter;
