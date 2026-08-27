import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Reviews() {
  const { productId } = useParams();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const fetchReviews = async () => {
    try {
      const response = await api.get(`/reviews/${productId}`);

      console.log("Product ID:", productId);
      console.log("Reviews:", response.data);

      setReviews(response.data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>Loading reviews...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">
        Product Reviews
      </h2>

      <p>
        <strong>Product ID:</strong> {productId}
      </p>

      {reviews.length === 0 ? (
        <div className="alert alert-info">
          No reviews found for this product.
        </div>
      ) : (
        reviews.map((review) => (
          <div
            className="card mb-3 shadow-sm"
            key={review._id}
          >
            <div className="card-body">

              <h5>
                ⭐ {review.rating}/5
              </h5>

              <p>
                {review.review}
              </p>

              <p>
                <strong>AI Prediction:</strong>{" "}
                {review.prediction}
              </p>

              <small className="text-muted">
                By: {review.user_email}
              </small>

            </div>
          </div>
        ))
      )}

    </div>
  );
}

export default Reviews;