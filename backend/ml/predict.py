import joblib
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model = joblib.load(os.path.join(BASE_DIR, "model", "model.pkl"))
vectorizer = joblib.load(os.path.join(BASE_DIR, "model", "vectorizer.pkl"))


def predict_review(review_text: str):

    review_vector = vectorizer.transform([review_text])

    prediction = model.predict(review_vector)[0]

    if prediction == 1:
        return "Genuine"

    return "Fake"
