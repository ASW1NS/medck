import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate=useNavigate();
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
        <div className="container">
          <div className="navbar-brand fw-bold">
             MedChecker
          </div>

       
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold text-success">
            Welcome to MedChecker
          </h1>

          <p className="lead text-muted">
            Find medicines easily from nearby pharmacies and manage pharmacy
            inventory efficiently.
          </p>
        </div>

        <div className="row justify-content-center">

          {/* User Card */}
          <div className="col-md-5 mb-4">
            <div className="card shadow-lg border-0 rounded-4 text-center p-4">
              <div style={{ fontSize: "70px" }}>👤</div>

              <h2 className="mt-3">User</h2>

              <p className="text-muted">
                Search medicines, locate nearby pharmacies and request medicines.
              </p>

              <button className="btn btn-success btn-lg mt-3"
               onClick={()=>navigate("/userlogin")}
               >
                Continue as User
              </button>
            </div>
          </div>

          {/* Pharmacy Card */}
          <div className="col-md-5 mb-4">
            <div className="card shadow-lg border-0 rounded-4 text-center p-4">
              <div style={{ fontSize: "70px" }}>🏥</div>

              <h2 className="mt-3">Pharmacy</h2>

              <p className="text-muted">
                Update medicine stock, manage inventory and serve customers.
              </p>

              <button className="btn btn-success btn-lg mt-3"
              onClick={() => navigate("/pharmacylogin")}>
                Continue as Pharmacy
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Features */}
      <section className="bg-light py-5">
        <div className="container">

          <h2 className="text-center mb-5">
            Why Choose MedChecker?
          </h2>

          <div className="row">

            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow p-4 text-center h-100">
                <h1>🔍</h1>
                <h4>Easy Search</h4>
                <p>
                  Search medicines from multiple pharmacies within seconds.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow p-4 text-center h-100">
                <h1>⚡</h1>
                <h4>Real-Time Stock</h4>
                <p>
                  Pharmacies update medicine availability instantly.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card border-0 shadow p-4 text-center h-100">
                <h1>📍</h1>
                <h4>Nearby Pharmacies</h4>
                <p>
                  Locate the nearest pharmacy with your required medicine.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-success text-white text-center py-3">
        © 2026 MedChecker
      </footer>
    </>
  );
}

export default Home;