import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddMedicine() {

    const navigate = useNavigate();
    const pharmacy = JSON.parse(localStorage.getItem("pharmacy"));

    const [medicineName, setMedicineName] = useState("");
    const [company, setCompany] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [expiryDate, setExpiryDate] = useState("");

    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const response = await fetch("http://127.0.0.1:5000/addmedicine", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                pharmacy_id: pharmacy.id,

                medicine_name: medicineName,

                company: company,

                price: price,

                quantity: quantity,

                

            })

        });

        const result = await response.json();

        alert(result.message);

        if (result.status === "success") {

            navigate("/pharmacydashboard");

        }

    }

    catch (error) {

        console.log(error);

        alert("Server Error");

    }

};

    return (

        <div className="container mt-5 mb-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow-lg border-0 rounded-4">

                        <div className="card-body p-5">

                            <h2 className="text-center text-success mb-4">

                                Add Medicine

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Medicine Name

                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Medicine Name"
                                        value={medicineName}
                                        onChange={(e)=>setMedicineName(e.target.value)}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Company Name

                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Company Name"
                                        value={company}
                                        onChange={(e)=>setCompany(e.target.value)}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Price

                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter Price"
                                        value={price}
                                        onChange={(e)=>setPrice(e.target.value)}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Quantity

                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter Quantity"
                                        value={quantity}
                                        onChange={(e)=>setQuantity(e.target.value)}
                                        required
                                    />

                                </div>

                                

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                >

                                    Add Medicine

                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AddMedicine;