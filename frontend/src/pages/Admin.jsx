import { useEffect, useState } from "react";
import api from "../services/api";

function Admin() {
  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState("all");

  const [showProductForm, setShowProductForm] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);

  const [productName, setProductName] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDescription, setProductDescription] = useState("");

  const totalReviews = reviews.length;

  const fakeReviews = reviews.filter(
    (item) =>
      item.prediction?.toLowerCase() === "fake"
  ).length;

  const genuineReviews = reviews.filter(
    (item) =>
      item.prediction?.toLowerCase() === "genuine"
  ).length;

  const fakePercentage =
    totalReviews > 0
      ? ((fakeReviews / totalReviews) * 100).toFixed(1)
      : 0;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reviewsResponse, productsResponse] =
        await Promise.all([
          api.get("/admin/reviews"),
          api.get("/products/")
        ]);

      setReviews(reviewsResponse.data.reviews);
      setProducts(productsResponse.data.products);

    } catch (error) {
      console.error(
        "Admin data error:",
        error.response?.data || error
      );

      alert("Unable to load admin data");

    } finally {
      setLoading(false);
    }
  };

  // =========================
  // PRODUCT FORM
  // =========================

  const clearProductForm = () => {
    setProductName("");
    setProductCategory("");
    setProductPrice("");
    setProductDescription("");
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const saveProduct = async (e) => {
    e.preventDefault();

    const productData = {
      name: productName,
      category: productCategory,
      price: Number(productPrice),
      description: productDescription
    };

    try {

      if (editingProduct) {

        await api.put(
          `/products/${editingProduct._id}`,
          productData
        );

        alert("Product updated successfully");

      } else {

        await api.post(
          "/products/",
          productData
        );

        alert("Product added successfully");
      }

      clearProductForm();

      fetchData();

    } catch (error) {

      console.error(
        "Product save error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.detail ||
        "Failed to save product"
      );
    }
  };

  // =========================
  // EDIT PRODUCT
  // =========================

  const editProduct = (product) => {

    setEditingProduct(product);

    setProductName(product.name);
    setProductCategory(product.category || "");
    setProductPrice(product.price);
    setProductDescription(product.description);

    setShowProductForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // =========================
  // DELETE PRODUCT
  // =========================

  const deleteProduct = async (productId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(
        `/products/${productId}`
      );

      alert("Product deleted successfully");

      fetchData();

    } catch (error) {

      console.error(
        "Product delete error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.detail ||
        "Failed to delete product"
      );
    }
  };

  // =========================
  // DELETE REVIEW
  // =========================

  const deleteReview = async (reviewId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(
        `/admin/reviews/${reviewId}`
      );

      alert("Review deleted successfully");

      fetchData();

    } catch (error) {

      console.error(
        "Delete review error:",
        error.response?.data || error
      );

      alert("Failed to delete review");
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>
          Loading admin dashboard...
        </h3>
      </div>
    );
  }

  const filteredReviews = reviews.filter(
    (item) => {

      if (filter === "all") {
        return true;
      }

      return (
        item.prediction?.toLowerCase() ===
        filter
      );
    }
  );

  return (
    <div className="container mt-5 pb-5">

      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2>
            🛡️ Admin Dashboard
          </h2>

          <p className="text-muted">
            Manage products and monitor reviews
          </p>
        </div>

      </div>


      {/* ========================= */}
      {/* REVIEW STATISTICS */}
      {/* ========================= */}

      <div className="row mb-5">

        <div className="col-md-3 mb-3">

          <div className="card shadow-sm h-100">

            <div className="card-body">

              <h6 className="text-muted">
                Total Reviews
              </h6>

              <h2>
                {totalReviews}
              </h2>

            </div>

          </div>

        </div>


        <div className="col-md-3 mb-3">

          <div className="card shadow-sm h-100">

            <div className="card-body">

              <h6 className="text-muted">
                Fake Reviews
              </h6>

              <h2 className="text-danger">
                {fakeReviews}
              </h2>

            </div>

          </div>

        </div>


        <div className="col-md-3 mb-3">

          <div className="card shadow-sm h-100">

            <div className="card-body">

              <h6 className="text-muted">
                Genuine Reviews
              </h6>

              <h2 className="text-success">
                {genuineReviews}
              </h2>

            </div>

          </div>

        </div>


        <div className="col-md-3 mb-3">

          <div className="card shadow-sm h-100">

            <div className="card-body">

              <h6 className="text-muted">
                Fake Review %
              </h6>

              <h2>
                {fakePercentage}%
              </h2>

            </div>

          </div>

        </div>

      </div>


      {/* ========================= */}
      {/* PRODUCT MANAGEMENT */}
      {/* ========================= */}

      <div className="card shadow-sm mb-5">

        <div className="card-header d-flex justify-content-between align-items-center">

          <h4 className="mb-0">
            🛍️ Product Management
          </h4>

          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingProduct(null);
              setProductName("");
              setProductCategory("");
              setProductPrice("");
              setProductDescription("");
              setShowProductForm(true);
            }}
          >
            + Add Product
          </button>

        </div>


        {/* PRODUCT FORM */}

        {showProductForm && (

          <div className="card-body border-bottom">

            <h5 className="mb-3">

              {editingProduct
                ? "✏️ Update Product"
                : "➕ Add New Product"}

            </h5>

            <form onSubmit={saveProduct}>

              <div className="row">

                <div className="col-md-6 mb-3">

                  <label className="form-label">
                    Product Name
                  </label>

                  <input
                    className="form-control"
                    value={productName}
                    onChange={(e) =>
                      setProductName(e.target.value)
                    }
                    required
                  />

                </div>


                <div className="col-md-6 mb-3">

                  <label className="form-label">
                    Category
                  </label>

                  <input
                    className="form-control"
                    value={productCategory}
                    onChange={(e) =>
                      setProductCategory(e.target.value)
                    }
                    required
                  />

                </div>


                <div className="col-md-6 mb-3">

                  <label className="form-label">
                    Price
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    value={productPrice}
                    onChange={(e) =>
                      setProductPrice(e.target.value)
                    }
                    required
                  />

                </div>


                <div className="col-md-12 mb-3">

                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="3"
                    value={productDescription}
                    onChange={(e) =>
                      setProductDescription(e.target.value)
                    }
                    required
                  />

                </div>

              </div>


              <button
                type="submit"
                className="btn btn-success me-2"
              >
                {editingProduct
                  ? "Update Product"
                  : "Add Product"}
              </button>


              <button
                type="button"
                className="btn btn-secondary"
                onClick={clearProductForm}
              >
                Cancel
              </button>

            </form>

          </div>

        )}


        {/* PRODUCT TABLE */}

        <div className="table-responsive">

          <table className="table table-hover mb-0">

            <thead className="table-dark">

              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>

            </thead>


            <tbody>

              {products.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center py-4"
                  >
                    No products found
                  </td>

                </tr>

              ) : (

                products.map((product) => (

                  <tr key={product._id}>

                    <td>
                      <strong>
                        {product.name}
                      </strong>
                    </td>

                    <td>
                      {product.category || "-"}
                    </td>

                    <td>
                      ₹{product.price}
                    </td>

                    <td>
                      {product.description}
                    </td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          editProduct(product)
                        }
                      >
                        ✏️ Edit
                      </button>


                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteProduct(product._id)
                        }
                      >
                        🗑️ Delete
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* ========================= */}
      {/* REVIEW MANAGEMENT */}
      {/* ========================= */}

      <div className="card shadow-sm">

        <div className="card-header">

          <h4 className="mb-0">
            ⭐ Review Management
          </h4>

        </div>


        <div className="card-body">

          <div className="mb-3">

            <label className="form-label">
              Filter Reviews
            </label>

            <select
              className="form-select"
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value)
              }
            >

              <option value="all">
                All Reviews
              </option>

              <option value="fake">
                Fake Reviews
              </option>

              <option value="genuine">
                Genuine Reviews
              </option>

            </select>

          </div>


          <div className="table-responsive">

            <table className="table table-bordered table-striped">

              <thead className="table-dark">

                <tr>

                  <th>
                    Product ID
                  </th>

                  <th>
                    Review
                  </th>

                  <th>
                    Rating
                  </th>

                  <th>
                    User
                  </th>

                  <th>
                    Prediction
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredReviews.length === 0 ? (

                  <tr>

                    <td
                      colSpan="6"
                      className="text-center"
                    >
                      No reviews found
                    </td>

                  </tr>

                ) : (

                  filteredReviews.map((item) => (

                    <tr key={item._id}>

                      <td>
                        {item.product_id}
                      </td>

                      <td>
                        {item.review}
                      </td>

                      <td>
                        {item.rating} ⭐
                      </td>

                      <td>
                        {item.user_email}
                      </td>

                      <td>

                        <span
                          className={
                            item.prediction
                              ?.toLowerCase() ===
                            "fake"
                              ? "badge bg-danger"
                              : "badge bg-success"
                          }
                        >
                          {item.prediction}
                        </span>

                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteReview(
                              item._id
                            )
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Admin;