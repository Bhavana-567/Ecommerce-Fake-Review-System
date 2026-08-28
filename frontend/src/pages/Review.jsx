import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Review() {

  const { productId } = useParams();

  const [product, setProduct] = useState(null);

  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  const [result, setResult] = useState(null);

  const [loadingProduct, setLoadingProduct] = useState(true);
  const [submitting, setSubmitting] = useState(false);


  // Fetch product details
  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response = await api.get(
          `/products/${productId}`
        );

        setProduct(response.data);

      } catch (error) {

        console.error(
          "Error fetching product:",
          error.response?.data || error
        );

      } finally {

        setLoadingProduct(false);

      }
    };

    fetchProduct();

  }, [productId]);


  // Submit review
  const submitReview = async (e) => {

    e.preventDefault();

    setSubmitting(true);

    try {

      const response = await api.post("/reviews/", {

        product_id: productId,

        review: review,

        rating: Number(rating),

      });

      console.log(
        "Review submitted:",
        response.data
      );

      // We only use this to show success message.
      // Prediction is NOT displayed to the user.
      setResult({
        message: "Your review has been submitted successfully."
      });

      setReview("");
      setRating(5);

    } catch (error) {

      console.error(
        "Review submission error:",
        error.response?.data || error
      );

      alert(
        `Failed to submit review: ${
          error.response?.data?.detail ||
          "Unknown error"
        }`
      );

    } finally {

      setSubmitting(false);

    }
  };


  // Loading product
  if (loadingProduct) {

    return (
      <div className="container mt-5 text-center">

        <div className="spinner-border text-primary mb-3"></div>

        <h4>
          Loading product...
        </h4>

      </div>
    );
  }


  // Product not found
  if (!product) {

    return (
      <div className="container mt-5">

        <div className="alert alert-danger">
          Product not found.
        </div>

      </div>
    );
  }


  return (

    <div
      className="container mt-5"
      style={{ maxWidth: "700px" }}
    >

      {/* Heading */}

      <h2 className="mb-4">
        ✍️ Write a Review
      </h2>


      {/* Product information */}

      <div className="card shadow-sm mb-4">

        <div className="card-body">

          <h4 className="card-title">
            {product.name}
          </h4>

          <h5 className="text-primary">
            ₹
            {Number(product.price)
              .toLocaleString("en-IN")}
          </h5>

          <p className="text-muted mb-0">
            {product.description}
          </p>

        </div>

      </div>


      {/* Review form */}

      <div className="card shadow-sm">

        <div className="card-body">

          <form onSubmit={submitReview}>

            <label className="form-label fw-bold">
              Your Review
            </label>

            <textarea
              className="form-control mb-4"
              placeholder="Write your experience with this product..."
              value={review}
              onChange={(e) =>
                setReview(e.target.value)
              }
              required
              rows="5"
            />


            <label className="form-label fw-bold">
              Rating
            </label>

            <select
              className="form-select mb-4"
              value={rating}
              onChange={(e) =>
                setRating(e.target.value)
              }
            >

              <option value="5">
                ⭐⭐⭐⭐⭐ — 5/5
              </option>

              <option value="4">
                ⭐⭐⭐⭐ — 4/5
              </option>

              <option value="3">
                ⭐⭐⭐ — 3/5
              </option>

              <option value="2">
                ⭐⭐ — 2/5
              </option>

              <option value="1">
                ⭐ — 1/5
              </option>

            </select>


            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={submitting}
            >

              {submitting
                ? "Submitting Review..."
                : "📝 Submit Review"}

            </button>

          </form>

        </div>

      </div>


      {/* Success message */}

      {result && (

        <div className="alert alert-success mt-4">

          <h5>
            ✅ Review Submitted Successfully!
          </h5>

          <p className="mb-0">
            Thank you for reviewing {product.name}.
          </p>

        </div>

      )}

    </div>

  );
}

export default Review;