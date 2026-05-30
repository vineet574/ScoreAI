import pandas as pd
import matplotlib.pyplot as plt
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv("student_data.csv")

X = df.drop("passed", axis=1)
y = df["passed"]

model = RandomForestClassifier(random_state=42)
model.fit(X, y)

importance = model.feature_importances_

plt.figure(figsize=(8, 5))
plt.bar(X.columns, importance)
plt.title("Feature Importance")
plt.ylabel("Importance Score")
plt.tight_layout()

plt.savefig("feature_importance.png")

print("Feature importance chart saved as feature_importance.png")