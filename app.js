const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Router = require("./api/routes/Router");

const app = express();

app.use(express.json());
app.use(cors());
app.use("/", Router);

const mongoURL = "mongodb+srv://mohanad:1234@cluster0.vv5g3i4.mongodb.net/";

mongoose.connect(mongoURL);

mongoose.connection.on("connected", () => {
  console.log("Mongoose is connected");
});

app.get("/", (req, res) => {
  res.status(200).json({
    msg: "Hello world",
    error: false,
  });
});

module.exports = app;
