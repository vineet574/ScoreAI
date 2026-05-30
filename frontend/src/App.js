import React, { useState, useEffect } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [form, setForm] = useState({
    hours_studied: "",
    attendance: "",
    previous_score: "",
    assignments_completed: ""
  });

  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get("http://localhost:3001/history");
      setHistory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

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
      fetchHistory();
    } catch (error) {
      alert("Prediction failed");
    }
  };

  const chartData = {
    labels: history.slice(0, 5).map((_, index) => `Prediction ${index + 1}`),
    datasets: [
      {
        label: "Prediction",
        data: history.slice(0, 5).map(item =>
          item.prediction === "Pass" ? 1 : 0
        )
      }
    ]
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

      <h2>Prediction History</h2>
      <ul>
        {history.slice(0, 5).map((item, index) => (
          <li key={index}>
            {item.prediction}
          </li>
        ))}
      </ul>

      <h2>Prediction Chart</h2>
      <Bar data={chartData} />
    </div>
  );
}

export default App;