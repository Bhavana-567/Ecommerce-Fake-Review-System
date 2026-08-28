from app.database import reviews_collection
from ml.predict import predict_review


def add_review(review, user):

    # AI analyzes the review in the backend
    prediction = predict_review(review.review)

    review_data = {
        "product_id": review.product_id,
        "review": review.review,
        "rating": review.rating,
        "user_email": user["email"],

        # Prediction is stored for admin
        "prediction": prediction
    }

    result = reviews_collection.insert_one(review_data)

    # Do NOT send prediction to the user
    return {
        "success": True,
        "review_id": str(result.inserted_id),
        "message": "Review submitted successfully"
    }


def get_reviews(product_id=None):

    if product_id:
        reviews = reviews_collection.find({
            "product_id": product_id
        })
    else:
        reviews = reviews_collection.find()

    result = []

    for review in reviews:
        review["_id"] = str(review["_id"])
        result.append(review)

    return result
def get_review_count(product_id):

    count = reviews_collection.count_documents({
        "product_id": product_id
    })

    return count
def get_average_rating(product_id):

    reviews = reviews_collection.find({
        "product_id": product_id
    })

    ratings = []

    for review in reviews:
        ratings.append(float(review["rating"]))

    if len(ratings) == 0:
        return 0

    return round(sum(ratings) / len(ratings), 1)
def get_review_stats(product_id):

    reviews = reviews_collection.find({
        "product_id": product_id
    })

    total_reviews = 0
    fake_reviews = 0
    genuine_reviews = 0

    for review in reviews:

        total_reviews += 1

        prediction = str(
            review.get("prediction", "")
        ).lower()

        if prediction == "fake":
            fake_reviews += 1

        elif prediction == "genuine":
            genuine_reviews += 1

    if total_reviews > 0:
        fake_percentage = round(
            (fake_reviews / total_reviews) * 100,
            1
        )

        genuine_percentage = round(
            (genuine_reviews / total_reviews) * 100,
            1
        )
    else:
        fake_percentage = 0
        genuine_percentage = 0

    return {
        "product_id": product_id,
        "total_reviews": total_reviews,
        "fake_reviews": fake_reviews,
        "genuine_reviews": genuine_reviews,
        "fake_percentage": fake_percentage,
        "genuine_percentage": genuine_percentage
    }