import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function Reviews() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductAndReviews();
  }, [productId]);

  const fetchProductAndReviews = async () => {
    try {
      // Get product details
      const productResponse = await api.get(
        `/products/${productId}`
      );

      setProduct(productResponse.data);

      // Get product-specific reviews
      const reviewResponse = await api.get(
        `/reviews/${productId}`
      );

      console.log("Product:", productResponse.data);
      console.log("Reviews:", reviewResponse.data);

      setReviews(reviewResponse.data);

    } catch (error) {
      console.error(
        "Error fetching product/reviews:",
        error.response?.data || error
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">

        <div className="spinner-border text-primary mb-3"></div>

        <h4>
          Loading product reviews...
        </h4>

      </div>
    );
  }

  return (
    <div className="container mt-5">

      {/* Product Information */}
      {product && (
        <div className="card shadow-sm mb-4">

          <div className="card-body">

            <h2 className="mb-2">
              🛍️ {product.name}
            </h2>

            <h5 className="text-primary">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </h5>

            <p className="text-muted">
              {product.description}
            </p>

          </div>

        </div>
      )}


      {/* Reviews Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h3>
          ⭐ Customer Reviews
        </h3>

        <button
          className="btn btn-success"
          onClick={() =>
            navigate(`/review/${productId}`)
          }
        >
          ✍️ Write Review
        </button>

      </div>


      {/* Reviews */}
      {reviews.length === 0 ? (

        <div className="alert alert-info">

          <h5>
            No reviews yet
          </h5>

          <p className="mb-0">
            Be the first person to review this product!
          </p>

        </div>

      ) : (

        reviews.map((review) => (

          <div
            className="card mb-3 shadow-sm"
            key={review._id}
          >

            <div className="card-body">

              {/* Rating */}
              <h5>
                {"⭐".repeat(Number(review.rating))}
                {" "}
                {review.rating}/5
              </h5>


              {/* Review */}
              <p className="mt-3">
                {review.review}
              </p>


              {/* AI Prediction */}
              <p>

                <strong>
                  🤖 AI Prediction:
                </strong>{" "}

                <span
                  className={
                    review.prediction?.toLowerCase() === "fake"
                      ? "badge bg-danger"
                      : "badge bg-success"
                  }
                >
                  {review.prediction}
                </span>

              </p>


              {/* User */}
              <small className="text-muted">
                👤 By: {review.user_email}
              </small>

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default Reviews;