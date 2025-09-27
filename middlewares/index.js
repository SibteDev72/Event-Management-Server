const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

const ReqResLogs = (filename) => {
  return (req, res, next) => {
    const now = new Date();
    const timestamp = now.toISOString().replace("T", " ").split(".")[0];
    const logLine = `[${timestamp}] ${req.method} ${req.path}\n`;
    fs.appendFile(filename, logLine, (err) => {
      if (err) console.error("Error writing to log file:", err);
    });
    next();
  };
};

const ValidateUser = () => {
  return (req, res, next) => {
    const token = req.headers["x-access-token"];
    jsonwebtoken.verify(token, req.app.get("secretKey"), (err) => {
      if (err)
        res.json({ status: "Authorization Failed", message: err.message });
      else next();
    });
  };
};

module.exports = { ReqResLogs, ValidateUser };
