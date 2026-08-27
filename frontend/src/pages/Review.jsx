/*import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Review() {
  const { productId } = useParams();

  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [result, setResult] = useState(null);

  const submitReview = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/reviews/", {
        product_id: productId,
        review: review,
        rating: Number(rating),
      });

      console.log("Review response:", response.data);

      setResult(response.data);

      setReview("");
      setRating(5);

    } catch (error) {
      console.error(
        "Review submission error:",
        error.response?.data || error
      );

      alert(
        `Failed to submit review: ${
          error.response?.data?.detail || "Unknown error"
        }`
      );
    }
  };

  return (
    <div
      className="container mt-5"
      style={{ maxWidth: "600px" }}
    >
      <h2 className="mb-4">
        Submit Product Review
      </h2>

      <div className="alert alert-info">
        <strong>Product ID:</strong> {productId}
      </div>

      <form onSubmit={submitReview}>

        <textarea
          className="form-control mb-3"
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          required
          rows="5"
        />

        <label className="form-label">
          Rating
        </label>

        <select
          className="form-select mb-3"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">5 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="1">1 ⭐</option>
        </select>

        <button
          type="submit"
          className="btn btn-primary w-100"
        >
          Analyze Review
        </button>

      </form>

      {result && (
        <div className="alert alert-success mt-4">

          <h4>
            Review Submitted Successfully!
          </h4>

          <p>
            <strong>Prediction:</strong>{" "}
            {result.prediction}
          </p>

          <p>
            {result.message}
          </p>

        </div>
      )}
    </div>
  );
}

export default Review;*/
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Review() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      const response = await api.get("/products/");

      const foundProduct = response.data.products.find(
        (item) => String(item.id) === String(productId)
      );

      setProduct(foundProduct);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/reviews/", {
        product_id: productId,
        review: review,
        rating: Number(rating),
      });

      console.log("Review response:", response.data);

      setResult(response.data);

      setReview("");
      setRating(5);

    } catch (error) {
      console.error(
        "Review submission error:",
        error.response?.data || error
      );

      alert(
        `Failed to submit review: ${
          error.response?.data?.detail || "Unknown error"
        }`
      );
    }
  };

  return (
    <div
      className="container mt-5"
      style={{ maxWidth: "600px" }}
    >
      <h2 className="mb-4">
        Write Product Review
      </h2>

      {product ? (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">

            <h4>{product.name}</h4>

            <h5 className="text-primary">
              ₹{product.price}
            </h5>

            <p className="text-muted">
              {product.description}
            </p>

          </div>
        </div>
      ) : (
        <div className="alert alert-warning">
          Loading product...
        </div>
      )}

      <form onSubmit={submitReview}>

        <textarea
          className="form-control mb-3"
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          required
          rows="5"
        />

        <label className="form-label">
          Rating
        </label>

        <select
          className="form-select mb-3"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="5">5 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="1">1 ⭐</option>
        </select>

        <button
          type="submit"
          className="btn btn-primary w-100"
        >
          Analyze Review
        </button>

      </form>

      {result && (
        <div className="alert alert-success mt-4">

          <h4>
            Review Submitted Successfully!
          </h4>

          <p>
            <strong>Prediction:</strong>{" "}
            {result.prediction}
          </p>

          <p>
            {result.message}
          </p>

        </div>
      )}
    </div>
  );
}

export default Review;