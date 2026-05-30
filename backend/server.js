const express = require("express");
const cors = require("cors");
const axios = require("axios");

const connectDB = require("./config/db");
const Student = require("./models/Student");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/predict", async (req, res) => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:5000/predict",
      req.body
    );

    await Student.create({
      hours_studied: req.body.hours_studied,
      attendance: req.body.attendance,
      previous_score: req.body.previous_score,
      assignments_completed: req.body.assignments_completed,
      prediction: response.data.result
    });

    res.json(response.data);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Prediction service unavailable"
    });
  }
});

app.get("/history", async (req, res) => {
  try {
    const history = await Student.find().sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({
      error: "Unable to fetch history"
    });
  }
});

app.listen(3001, () => {
  console.log("Node server running on port 3001");
});