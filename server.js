const express = require("express");
const cors = require("cors");
const middlewares = require("./middlewares");
require("dotenv").config();

// Database
require("./database/Database");

const app = express();
// PORT
const PORT = process.env.PORT;

// Enable CORS for all origins
app.use(cors());

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(middlewares.ReqResLogs("logs.txt"));

// Set Secret Key for JWT
app.set("secretKey", process.env.SECRET_KEY);

// Routes
const UserRouter = require("./routes/User");
const EventRoute = require("./routes/Event");

// Public routes (no authentication required)
app.use("/user", UserRouter);
app.use("/event/public", EventRoute);

// Protected routes (authentication required)
app.use("/event", middlewares.ValidateUser(), EventRoute);

app.listen(PORT, () =>
  console.log(`Event Management App Server is Running at PORT:${PORT}`)
);
