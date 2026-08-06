import React, { useState } from "react";

function PrescriptionReader() {

    const [file, setFile] = useState(null);

    const uploadPrescription = async () => {

        if (!file) {

            alert("Please select a prescription.");

            return;

        }

        const formData = new FormData();

        formData.append("prescription", file);

        try {

            const response = await fetch("http://127.0.0.1:5000/readprescription", {

                method: "POST",

                body: formData

            });

            const result = await response.json();

            console.log(result);

        }

        catch {

            alert("Upload Failed");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-5">

                <h2 className="text-success text-center">

                    AI Prescription Reader

                </h2>

                <p className="text-center text-secondary">

                    Upload your doctor's prescription to automatically search medicines.

                </p>

                <input

                    type="file"

                    className="form-control mb-4"

                    accept="image/*,.pdf"

                    onChange={(e)=>setFile(e.target.files[0])}

                />

                <button

                    className="btn btn-success"

                    onClick={uploadPrescription}

                >

                    Upload Prescription

                </button>

            </div>

        </div>

    );

}

export default PrescriptionReader;