const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/ngoDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(() => console.log("MongoDB Error"));

const Data = require("./model");

// ================= Login API =================

app.post("/login", (req, res) => {

  const { username, password } = req.body;

  // Simple demo login (for mini project)
  if (username === "admin" && password === "1234") {

    res.json({
      success: true,
      message: "Login Successful"
    });

  } else {

    res.json({
      success: false,
      message: "Invalid Credentials"
    });

  }

});

// API: Save Data
app.post("/add", async (req, res) => {
  await Data.create(req.body);
  res.send("Data Saved Successfully");
});

// API: Get Data
app.get("/data", async (req, res) => {
  const result = await Data.find();
  res.json(result);
});

// Start Server
app.listen(3000, () => {
  console.log("Server Running on http://localhost:3000");
});

// ============ IMPACT SCORE ============

app.get("/impact", async (req, res) => {

  const data = await Data.find();

  const total = data.length;

  const completed = data.filter(
    d => d.status === "Completed"
  ).length;

  const score = total === 0 ? 0 : Math.round((completed / total) * 100);

  res.json({
    total,
    completed,
    impactScore: score
  });

});