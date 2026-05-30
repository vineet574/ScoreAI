const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
  hours_studied: Number,
  attendance: Number,
  previous_score: Number,
  assignments_completed: Number,
  prediction: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Student", StudentSchema);