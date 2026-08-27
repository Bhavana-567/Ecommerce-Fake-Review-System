import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  let role = null;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      role = decoded.role;
    } catch (error) {
      console.error("Invalid token");
      localStorage.removeItem("token");
    }
  }

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">

      <div className="container">

        <Link
          className="navbar-brand fw-bold"
          to="/"
        >
          🛒 FakeReview AI
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarContent"
        >

          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/"
              >
                🏠 Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/products"
              >
                🛍️ Products
              </Link>
            </li>

            {/* ADMIN ONLY */}
            {role === "admin" && (
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/admin"
                >
                  🛡️ Admin
                </Link>
              </li>
            )}

          </ul>

          <div className="d-flex align-items-center">

            {!token ? (
              <>
                <Link
                  className="btn btn-outline-light me-2"
                  to="/login"
                >
                  Login
                </Link>

                <Link
                  className="btn btn-primary"
                  to="/register"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                {/* Show role */}
                <span className="text-white me-3">
                  {role === "admin"
                    ? "🛡️ Admin"
                    : "👤 User"}
                </span>

                <button
                  className="btn btn-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;