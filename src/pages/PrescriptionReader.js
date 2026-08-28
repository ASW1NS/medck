import React, { useState } from "react";

function PrescriptionReader() {

    const [file, setFile] = useState(null);

    const [medicines, setMedicines] = useState([]);

    const [pharmacies, setPharmacies] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    const getCurrentLocation = () => {

        return new Promise((resolve, reject) => {

            if (!navigator.geolocation) {

                reject("Geolocation is not supported.");

                return;

            }

            navigator.geolocation.getCurrentPosition(

                (position) => {

                    resolve({

                        latitude: position.coords.latitude,

                        longitude: position.coords.longitude

                    });

                },

                () => {

                    reject("Please allow location access.");

                }

            );

        });

    };


    const uploadPrescription = async () => {

        if (!file) {

            alert("Please select a prescription.");

            return;

        }


        setLoading(true);

        setError("");

        setMedicines([]);

        setPharmacies([]);


        try {

            // Get user location
            const location = await getCurrentLocation();


            // --------------------------------
            // STEP 1: Read prescription
            // --------------------------------

            const formData = new FormData();

            formData.append("prescription", file);


            const response = await fetch(
                "http://127.0.0.1:5000/readprescription",
                {
                    method: "POST",
                    body: formData
                }
            );


            const result = await response.json();


            if (result.status !== "success") {

                throw new Error(
                    result.message || "Prescription reading failed."
                );

            }


            const detectedMedicines = result.medicines || [];

            setMedicines(detectedMedicines);


            if (detectedMedicines.length === 0) {

                setError(
                    "No medicines found in the prescription."
                );

                return;

            }


            // --------------------------------
            // STEP 2: Find pharmacies
            // --------------------------------

            const pharmacyResponse = await fetch(
                "http://127.0.0.1:5000/prescriptionpharmacies",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        medicines: detectedMedicines,

                        user_latitude: location.latitude,

                        user_longitude: location.longitude

                    })

                }
            );


            const pharmacyResult =
                await pharmacyResponse.json();


            if (pharmacyResult.status !== "success") {

                throw new Error(
                    pharmacyResult.message ||
                    "Pharmacy search failed."
                );

            }


            setPharmacies(
                pharmacyResult.pharmacies || []
            );

        }

        catch (error) {

            console.log(error);

            setError(
                error.message ||
                error ||
                "Something went wrong."
            );

        }

        finally {

            setLoading(false);

        }

    };


    return (

        <div className="container mt-5 mb-5">

            <div className="card shadow p-5 rounded-4">

                <h2 className="text-success text-center">

                    AI Prescription Reader

                </h2>


                <p className="text-center text-secondary">

                    Upload your doctor's prescription to
                    automatically search medicines.

                </p>


                <input

                    type="file"

                    className="form-control mb-4"

                    accept="image/*"

                    onChange={(e) =>
                        setFile(e.target.files[0])
                    }

                />


                <button

                    className="btn btn-success"

                    onClick={uploadPrescription}

                    disabled={loading}

                >

                    {loading
                        ? "Reading Prescription..."
                        : "Upload Prescription"
                    }

                </button>


                {/* Error */}

                {error && (

                    <div className="alert alert-warning mt-4">

                        {error}

                    </div>

                )}


                {/* Detected Medicines */}

                {medicines.length > 0 && (

                    <div className="mt-5">

                        <h4 className="text-success fw-bold">

                            Detected Medicines

                        </h4>


                        <div className="card mt-3">

                            <div className="card-body">

                                {medicines.map(
                                    (medicine, index) => (

                                        <p key={index}>

                                            ✓ {medicine}

                                        </p>

                                    )
                                )}

                            </div>

                        </div>

                    </div>

                )}


                {/* Pharmacies */}

                {pharmacies.length > 0 && (

                    <div className="mt-5">

                        <h4 className="text-success fw-bold">

                            Nearby Pharmacies

                        </h4>


                        {pharmacies.map(
                            (pharmacy) => (

                                <div
                                    key={pharmacy.pharmacy_id}
                                    className="card shadow mt-3"
                                >

                                    <div className="card-body">

                                        <h4 className="text-success">

                                            {pharmacy.pharmacy_name}

                                        </h4>


                                        <p>

                                            <strong>
                                                Location:
                                            </strong>{" "}

                                            {pharmacy.location}

                                        </p>


                                        


                                        <p>

                                            <strong>
                                                Medicines Available:
                                            </strong>{" "}

                                            {pharmacy.medicine_count}
                                            {" / "}
                                            {medicines.length}

                                        </p>


                                        <hr />


                                        {pharmacy.medicines.map(
                                            (medicine) => (

                                                <div
                                                    key={
                                                        medicine.medicine_id
                                                    }
                                                    className="mb-3"
                                                >

                                                    <strong>

                                                        {
                                                            medicine.medicine_name
                                                        }

                                                    </strong>

                                                    <br />

                                                    Company:{" "}

                                                    {
                                                        medicine.company
                                                    }

                                                    <br />

                                                    Price: ₹

                                                    {
                                                        medicine.price
                                                    }

                                                    <br />

                                                    Quantity:{" "}

                                                    {
                                                        medicine.quantity
                                                    }

                                                </div>

                                            )
                                        )}


                                        <button

                                            className="btn btn-primary"

                                            onClick={() =>
                                                window.open(
                                                    pharmacy.maps_link,
                                                    "_blank"
                                                )
                                            }

                                        >

                                            Open in Maps

                                        </button>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                )}


                {/* No pharmacy */}

                {!loading &&
                    medicines.length > 0 &&
                    pharmacies.length === 0 && (

                        <div className="alert alert-danger mt-4">

                            No pharmacy found for the prescribed
                            medicines.

                        </div>

                    )}

            </div>

        </div>

    );

}

export default PrescriptionReader;