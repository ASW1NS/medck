import React from "react";
import { useNavigate } from "react-router-dom";
import addMedicine from "../assets/addmed.png";
import viewMedicine from "../assets/viewmed.png";
import updateMedicine from "../assets/updatemed.png";
import deleteMedicine from "../assets/deletemed.png";






function Pharmacydashboard() {

    const pharmacy = JSON.parse(localStorage.getItem("pharmacy"));

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("pharmacy");

        navigate("/pharmacylogin",{replace:true});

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
                    data-bs-target="#pharmacyMenu"
                >

                    <i className="bi bi-list fs-2"></i>

                </button>

            </div>

        </nav>

        {/* Offcanvas */}

        <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="pharmacyMenu"
        >

            <div className="offcanvas-header">

                <h5 className="fw-bold">

                    Menu

                </h5>

                <button
                    className="btn-close"
                    data-bs-dismiss="offcanvas"
                ></button>

            </div>

            <div className="offcanvas-body">

                <button className="btn btn-success w-100 mb-3">

                    Pharmacy Profile

                </button>

                <button
                    className="btn btn-danger w-100"
                    onClick={logout}
                >

                    Logout

                </button>

            </div>

        </div>

        {/* Dashboard */}

        <div className="container mt-5">

            <h2 className="text-center fw-bold text-success">

                Welcome {pharmacy.pharmacy_name}

            </h2>

            <p className="text-center text-secondary mb-5">

                Manage your medicines and inventory.

            </p>

            <div className="row">

                {/* Add Medicine */}

                <div className="col-md-6 mb-4">

                    <div className="card shadow rounded-4 h-100">

                        <img
                            src={addMedicine}
                            className="card-img-top"
                            alt="Add Medicine"
                            style={{
                                height:"250px",
                                objectFit:"cover"
                            }}
                        />

                        <div className="card-body text-center">

                            <h4>

                                Add Medicine

                            </h4>

                            <p>

                                Add new medicines to your inventory.

                            </p>

                            <button
                                className="btn btn-success"
                            >

                                Add Medicine →

                            </button>

                        </div>

                    </div>

                </div>

                {/* View Medicine */}

                <div className="col-md-6 mb-4">

                    <div className="card shadow rounded-4 h-100">

                        <img
                            src={viewMedicine}
                            className="card-img-top"
                            alt="View Medicine"
                            style={{
                                height:"250px",
                                objectFit:"cover"
                            }}
                        />

                        <div className="card-body text-center">

                            <h4>

                                View Medicines

                            </h4>

                            <p>

                                View all medicines in inventory.

                            </p>

                            <button
                                className="btn btn-success"
                            >

                                View Medicines →

                            </button>

                        </div>

                    </div>

                </div>


                {/* Update Medicine */}

                <div className="col-md-6 mb-4">

                    <div className="card shadow rounded-4 h-100">

                        <img
                            src={updateMedicine}
                            className="card-img-top"
                            alt="View Medicine"
                            style={{
                                height:"250px",
                                objectFit:"cover"
                            }}
                        />

                        <div className="card-body text-center">

                            <h4>

                                Update Medicines

                            </h4>

                            <p>

                                Update medicines in your inventory.

                            </p>

                            <button
                                className="btn btn-success"
                            >

                                Update Medicines →

                            </button>

                        </div>

                    </div>

                </div>

                {/* Delete Medicine */}

                <div className="col-md-6 mb-4">

                    <div className="card shadow rounded-4 h-100">

                        <img
                            src={deleteMedicine}
                            className="card-img-top"
                            alt="View Medicine"
                            style={{
                                height:"250px",
                                objectFit:"cover"
                            }}
                        />

                        <div className="card-body text-center">

                            <h4>

                                Delete Medicines

                            </h4>

                            <p>

                                Delete medicines in your inventory.

                            </p>

                            <button
                                className="btn btn-success"
                            >

                                Delete Medicines →

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

        </>

    );

}

export default Pharmacydashboard;