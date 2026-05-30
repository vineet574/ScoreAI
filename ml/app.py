from flask import Flask, request, jsonify
import joblib
import pandas as pd

app = Flask(__name__)

model = joblib.load("student_predictor.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    df = pd.DataFrame([{
        "hours_studied": data["hours_studied"],
        "attendance": data["attendance"],
        "previous_score": data["previous_score"],
        "assignments_completed": data["assignments_completed"]
    }])

    prediction = model.predict(df)[0]

    return jsonify({
        "prediction": int(prediction),
        "result": "Pass" if prediction == 1 else "Fail"
    })

if __name__ == "__main__":
    app.run(debug=True)