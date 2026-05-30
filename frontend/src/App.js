import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    hours_studied: "",
    attendance: "",
    previous_score: "",
    assignments_completed: ""
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: Number(e.target.value)
    });
  };

  const predict = async () => {
    try {
      const response = await axios.post(
        "http://localhost:3001/predict",
        form
      );

      setResult(response.data.result);
    } catch (error) {
      alert("Prediction failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>ScoreAI</h1>

      <input
        type="number"
        name="hours_studied"
        placeholder="Hours Studied"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="attendance"
        placeholder="Attendance %"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="previous_score"
        placeholder="Previous Score"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="assignments_completed"
        placeholder="Assignments Completed"
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={predict}>Predict</button>

      <h2>{result}</h2>
    </div>
  );
}

export default App;