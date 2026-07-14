import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function PharmacyLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await fetch("http://127.0.0.1:5000/pharmacylogin", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })

            });

            const result = await response.json();

            alert(result.message);

            if (result.status === "success") {

                    localStorage.setItem("pharmacy",JSON.stringify(result.pharmacy));

                navigate("/pharmacydashboard");

            }

        }

        catch (error) {

            console.log(error);

            alert("Server Error");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center text-success mb-4">

                            Pharmacy Login

                        </h2>

                        <form onSubmit={handleLogin}>

                            <div className="mb-3">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-success w-100"
                            >
                                Login
                            </button>

                        </form>

                        <hr />

                        <p className="text-center">

                            New Pharmacy?

                        </p>

                        <button
                            className="btn btn-outline-success w-100"
                            onClick={() => navigate("/pharmacyregister")}
                        >

                            Register

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default PharmacyLogin;