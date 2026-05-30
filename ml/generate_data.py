import pandas as pd
import numpy as np

np.random.seed(42)

n = 10000

hours_studied = np.random.randint(1, 10, n)
attendance = np.random.randint(50, 101, n)
previous_score = np.random.randint(40, 101, n)
assignments_completed = np.random.randint(0, 11, n)

final_score = (
    hours_studied * 5
    + attendance * 0.3
    + previous_score * 0.4
    + assignments_completed * 2
    + np.random.normal(0, 5, n)
)

passed = (final_score >= 60).astype(int)

df = pd.DataFrame({
    "hours_studied": hours_studied,
    "attendance": attendance,
    "previous_score": previous_score,
    "assignments_completed": assignments_completed,
    "passed": passed
})

df.to_csv("student_data.csv", index=False)

print("Dataset created successfully")
print(df.head())