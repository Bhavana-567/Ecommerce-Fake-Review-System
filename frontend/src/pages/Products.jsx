import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [reviewCounts, setReviewCounts] = useState({});
  const [averageRatings, setAverageRatings] = useState({});
  const [reviewStats, setReviewStats] = useState({});
  const [loading, setLoading] = useState(true);

  // Search, filter and sort
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

 const fetchProducts = async () => {
  try {
    const response = await api.get("/products/");

    const productList = response.data.products;

    setProducts(productList);

    const counts = {};
    const ratings = {};
    const stats = {};

    for (const product of productList) {

      // Review count
      try {
        const countResponse = await api.get(
          `/reviews/count/${product._id}`
        );

        counts[product._id] =
          countResponse.data.count;

      } catch (error) {
        console.error(
          `Failed to get review count for ${product.name}`
        );

        counts[product._id] = 0;
      }


      // Average rating
      try {
        const ratingResponse = await api.get(
          `/reviews/rating/${product._id}`
        );

        ratings[product._id] =
          ratingResponse.data.average_rating;

      } catch (error) {
        console.error(
          `Failed to get rating for ${product.name}`
        );

        ratings[product._id] = 0;
      }


      // Fake / Genuine statistics
      try {
        const statsResponse = await api.get(
          `/reviews/stats/${product._id}`
        );

        stats[product._id] =
          statsResponse.data;

      } catch (error) {
        console.error(
          `Failed to get review statistics for ${product.name}`
        );

        stats[product._id] = {
          total_reviews: 0,
          fake_reviews: 0,
          genuine_reviews: 0,
          fake_percentage: 0,
          genuine_percentage: 0
        };
      }
    }

    setReviewCounts(counts);
    setAverageRatings(ratings);
    setReviewStats(stats);

  } catch (error) {
    console.error(
      "Error fetching products:",
      error.response?.data || error
    );

    alert("Unable to load products");

  } finally {
    setLoading(false);
  }
};

  // Get unique categories
  const categories = [
    "all",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];

  // Search + Filter + Sort
  const filteredProducts = products
    .filter((product) => {

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "all" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {

      if (sort === "low") {
        return Number(a.price) - Number(b.price);
      }

      if (sort === "high") {
        return Number(b.price) - Number(a.price);
      }

      return 0;
    });

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary mb-3"></div>
        <h4>Loading products...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      {/* Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>🛍️ Products</h2>
          <p className="text-muted">
            Explore products and check customer reviews
          </p>
        </div>

        <span className="badge bg-primary fs-6">
          {filteredProducts.length} Products
        </span>
      </div>


      {/* Search + Filter */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">

          <div className="row g-3">

            {/* Search */}
            <div className="col-md-5">

              <label className="form-label">
                🔍 Search Product
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Search by product name..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>


            {/* Category */}
            <div className="col-md-3">

              <label className="form-label">
                🏷️ Category
              </label>

              <select
                className="form-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >

                {categories.map((cat) => (

                  <option
                    key={cat}
                    value={cat}
                  >
                    {cat === "all"
                      ? "All Categories"
                      : cat}
                  </option>

                ))}

              </select>

            </div>


            {/* Sort */}
            <div className="col-md-4">

              <label className="form-label">
                💰 Sort by Price
              </label>

              <select
                className="form-select"
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value)
                }
              >

                <option value="default">
                  Default
                </option>

                <option value="low">
                  Price: Low → High
                </option>

                <option value="high">
                  Price: High → Low
                </option>

              </select>

            </div>

          </div>

        </div>
      </div>


      {/* Products */}
      <div className="row">

        {filteredProducts.length === 0 ? (

          <div className="text-center mt-5">

            <h4>😕 No products found</h4>

            <p className="text-muted">
              Try changing your search or category.
            </p>

            <button
              className="btn btn-outline-primary"
              onClick={() => {
                setSearch("");
                setCategory("all");
                setSort("default");
              }}
            >
              Clear Filters
            </button>

          </div>

        ) : (

          filteredProducts.map((product) => (

            <div
              className="col-md-4 mb-4"
              key={product._id}
            >

              <div className="card h-100 shadow-sm">

                <div className="card-body d-flex flex-column">

                  {/* Product name */}
                  <h5 className="card-title">
                    {product.name}
                  </h5>

                  {/* Category */}
                  {product.category && (
                    <span className="badge bg-secondary mb-2 align-self-start">
                      {product.category}
                    </span>
                  )}

                  {/* Price */}
                  <h5 className="text-primary">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </h5>

                  {/* Description */}
                  <p className="card-text">
                    {product.description}
                  </p>

                  {/* Reviews */}
                  <div className="mb-3">

  {/* Average Rating */}
  <div>
    <strong>
      ⭐ {averageRatings[product._id] || 0}/5
    </strong>
  </div>

  {/* Total Reviews */}
  <small className="text-muted">
    {reviewCounts[product._id] || 0} Reviews
  </small>


  {/* Fake / Genuine Analysis */}
  {reviewStats[product._id] &&
    reviewStats[product._id].total_reviews > 0 && (

      <div className="mt-3">

        <h6>
          🤖 Review Analysis
        </h6>


        {/* Genuine Reviews */}
        <div className="d-flex justify-content-between">

          <small className="text-success">
            Genuine Reviews
          </small>

          <small className="text-success">
            {reviewStats[product._id].genuine_reviews}
            {" "}
            (
            {reviewStats[product._id].genuine_percentage}
            %)
          </small>

        </div>

        <div className="progress mb-2">

          <div
            className="progress-bar bg-success"
            style={{
              width: `${reviewStats[product._id].genuine_percentage}%`
            }}
          />

        </div>


        {/* Fake Reviews */}
        <div className="d-flex justify-content-between">

          <small className="text-danger">
            Fake Reviews
          </small>

          <small className="text-danger">
            {reviewStats[product._id].fake_reviews}
            {" "}
            (
            {reviewStats[product._id].fake_percentage}
            %)
          </small>

        </div>

        <div className="progress">

          <div
            className="progress-bar bg-danger"
            style={{
              width: `${reviewStats[product._id].fake_percentage}%`
            }}
          />

        </div>

      </div>
    )}

</div>

                  {/* Buttons */}
                  <div className="d-flex gap-2 mt-auto">

                    <button
                      className="btn btn-primary flex-fill"
                      onClick={() =>
                        navigate(
                          `/reviews/${product._id}`
                        )
                      }
                    >
                      👀 Reviews
                    </button>

                    <button
                      className="btn btn-success flex-fill"
                      onClick={() =>
                        navigate(
                          `/review/${product._id}`
                        )
                      }
                    >
                      ✍️ Write
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Products;