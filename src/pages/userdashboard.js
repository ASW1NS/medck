import React from "react";
import { useNavigate } from "react-router-dom";
import searchMedicine from "../assets/searchmed.png";
import searchPharmacy from "../assets/pharmacysearch.png";

function UserDashboard() {

        const user = JSON.parse(localStorage.getItem("user"));


    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/userlogin",{replace:true});

    };

    return (
    <> 

          {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
  <div className="container">

    <div className="navbar-brand fw-bold">
      MedChecker
    </div>

    <button
      className="btn btn-success border-0"
      type="button"
      data-bs-toggle="offcanvas"
      data-bs-target="#userMenu"
    >
      <i className="bi bi-list fs-2"></i>
    </button>

  </div>
</nav>


      {/* Sliding Side Menu */}
<div
  className="offcanvas offcanvas-end bg-mute text-white"
  tabIndex="-1"
  id="userMenu"
>
  <div className="offcanvas-header border-bottom border-success">
    <h5 className="offcanvas-title fw-bold text-dark ">
      Menu
    </h5>

    <button
      type="button"
      className="btn-close btn-close-dark "
      data-bs-dismiss="offcanvas"
    ></button>
  </div>

  <div className="offcanvas-body">

    <button className="btn btn-success text-white w-100 mb-3 fw-bold">
      <i className="bi bi-person-circle me-2"></i>
      My Profile
    </button>

    <button className="btn btn-danger w-100 fw-bold" onClick={logout}>
      <i className="bi bi-box-arrow-right me-2"></i>
      Logout
    </button>

  </div>
</div>

      

        

<div className="container mt-5">

    <h2 className="text-center fw-bold text-success mb-4">
        Welcome {user.name}
    </h2>

      <p className="text-center text-secondary mx-auto fs-5 mb-4">
            Finding medicines has never been easier. Search for your required medicines, explore nearby pharmacies—all in one place.
          </p>

    <div className="row">

        {/* Search Medicine */}
        <div className="col-md-6 mb-5">
            <div className="card shadow rounded-4 h-100">

                <img
                    src={searchMedicine}
                    className="card-img-top  "
                    alt="Card"
                    style={{
                        height: "250px",
                        width: "100%",
                        objectFit: "cover"
                    }}
                />



                <div className="card-body text-center">

                    

                    <h4 className="card-title">
                        Search Medicine 
                    </h4>

                    <p className="card-text">
                        Search medicines availability.
                    </p>

                    <button
                        className="btn btn-success"
                        onClick={() => navigate("/searchmedicine")}
                    >
                        Search Now → 
                    </button>

                </div>
            </div>
        </div>

        {/* Nearby Pharmacy */}
        <div className="col-md-6 mb-5">
            <div className="card shadow rounded-4 h-100">


                <img
                    src={searchPharmacy}
                    className="card-img-top  "
                    alt="Card"
                     style={{
                        height: "250px",
                        width: "100%",
                        objectFit: "cover"
                    }}
                />

                <div className="card-body text-center">


                    <h4 className="card-title">
                        Prescription Reader
                    </h4>

                    <p className="card-text">
                        Upload your prescription and find medicines.
                    </p>

                    <button
                        className="btn btn-success"
                        onClick={() => navigate("/prescriptionreader")}
                    >
                        Upload Prescription →
                    </button>

                </div>
            </div>
        </div>

     

        

    </div>

    

</div>
     </>  
    );

}

export default UserDashboard;