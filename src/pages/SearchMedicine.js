import React, { useEffect, useState } from "react";

function SearchMedicine() {

    const [medicineName, setMedicineName] = useState("");

    const [medicines, setMedicines] = useState([]);
    const [latitude, setLatitude] = useState("");
    const [longitude, setLongitude] = useState("");

    const getCurrentLocation = () => {

    if (!navigator.geolocation) {

        alert("Geolocation is not supported.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        (position) => {

            setLatitude(position.coords.latitude);

            setLongitude(position.coords.longitude);

        },

        () => {

            alert("Please allow location access.");

        }

    );

};

    useEffect(() => {

        getCurrentLocation();

    }, []);

    const searchMedicine = async () => {

        if (medicineName.trim() === "") {

            alert("Enter Medicine Name");

            return;

        }

        try {

            const response = await fetch("http://127.0.0.1:5000/searchmedicine", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    medicine_name: medicineName,
                    user_latitude: latitude,
                    user_longitude: longitude

                })

            });

            const result = await response.json();

            setMedicines(result);

        }

        catch (error) {

            console.log(error);

            alert("Search Failed");

        }

    };
   
    console.log("User Latitude:", latitude);
    console.log("User Longitude:", longitude);

    return (

        <div className="container mt-5">

            <h2 className="text-center text-success fw-bold mb-4">

                Search Medicine

            </h2>

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="input-group">

                        <input

                            type="text"

                            className="form-control"

                            placeholder="Enter Medicine Name"

                            value={medicineName}

                            onChange={(e) => setMedicineName(e.target.value)}

                        />

                        <button

                            className="btn btn-success"

                            onClick={searchMedicine}

                        >

                            Search

                        </button>

                    </div>

                </div>

            </div>

            <div className="mt-5">

                {

                    medicines.length === 0 ?

                    <h5 className="text-center text-secondary">

                        No Medicines Found

                    </h5>

                    :

                    medicines.map((medicine) => (

                        <div
                            key={medicine.id}
                            className="card shadow mb-3"
                        >

                            <div className="card-body">

                                <h4 className="text-success">

                                    {medicine.pharmacy_name}

                                </h4>

                                <hr />

                                <p>

                                    <strong>Medicine :</strong> {medicine.medicine_name}

                                </p>

                                <p>

                                    <strong>Company :</strong> {medicine.company}

                                </p>

                                <p>

                                    <strong>Price :</strong> ₹{medicine.price}

                                </p>

                                <p>

                                    <strong>Available Quantity :</strong> {medicine.quantity}

                                </p>

                                <p>

                                    <strong>Location :</strong>

                                    {medicine.location}

                                </p>

                                <p>

                                    <strong>Distance :</strong>

                                    {medicine.distance} km

                                </p>

                                <button
                                    className="btn btn-primary"
                                    onClick={() => window.open(medicine.maps_link, "_blank")}
                                >
                                    Open in Maps
                                </button>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default SearchMedicine;