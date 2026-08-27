import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-dark text-white py-5">
        <div className="container py-5">

          <div className="row align-items-center">

            <div className="col-md-7">

              <span className="badge bg-primary mb-3">
                🤖 AI Powered
              </span>

              <h1 className="display-4 fw-bold">
                Detect Fake Reviews
                <br />
                With AI
              </h1>

              <p className="lead mt-3">
                Make smarter shopping decisions with our
                AI-powered fake review detection system.
              </p>

              <div className="mt-4">

                <Link
                  to="/products"
                  className="btn btn-primary btn-lg me-3"
                >
                  🛍️ Explore Products
                </Link>

                <Link
                  to="/register"
                  className="btn btn-outline-light btn-lg"
                >
                  Get Started
                </Link>

              </div>

            </div>

            <div className="col-md-5 text-center mt-4 mt-md-0">

              <div
                className="bg-white text-dark rounded-4 shadow-lg p-4"
              >

                <div className="display-1">
                  🤖
                </div>

                <h3 className="fw-bold mt-3">
                  AI Review Analysis
                </h3>

                <p className="text-muted">
                  Every review is analyzed to identify
                  potentially fake or genuine feedback.
                </p>

                <div className="alert alert-success">
                  🟢 Genuine Review Detected
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* Features */}
      <section className="py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              Why FakeReview AI?
            </h2>

            <p className="text-muted">
              Powerful features for safer online shopping
            </p>

          </div>


          <div className="row g-4">

            <div className="col-md-4">

              <div className="card h-100 border-0 shadow-sm text-center p-4">

                <div className="display-4">
                  🤖
                </div>

                <h4 className="mt-3">
                  AI Detection
                </h4>

                <p className="text-muted">
                  Analyze customer reviews using
                  machine learning technology.
                </p>

              </div>

            </div>


            <div className="col-md-4">

              <div className="card h-100 border-0 shadow-sm text-center p-4">

                <div className="display-4">
                  🔍
                </div>

                <h4 className="mt-3">
                  Product Reviews
                </h4>

                <p className="text-muted">
                  View reviews specifically belonging
                  to each product.
                </p>

              </div>

            </div>


            <div className="col-md-4">

              <div className="card h-100 border-0 shadow-sm text-center p-4">

                <div className="display-4">
                  🛡️
                </div>

                <h4 className="mt-3">
                  Admin Protection
                </h4>

                <p className="text-muted">
                  Administrators can monitor and manage
                  suspicious reviews.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* Call to Action */}
      <section className="bg-light py-5">

        <div className="container text-center">

          <h2 className="fw-bold">
            Ready to explore?
          </h2>

          <p className="text-muted">
            Browse products and discover trustworthy reviews.
          </p>

          <Link
            to="/products"
            className="btn btn-primary btn-lg"
          >
            Explore Products →
          </Link>

        </div>

      </section>


      {/* Footer */}
      <footer className="bg-dark text-white py-4">

        <div className="container text-center">

          <h5>
            🛒 FakeReview AI
          </h5>

          <p className="text-secondary mb-0">
            AI-powered fake review detection system
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;