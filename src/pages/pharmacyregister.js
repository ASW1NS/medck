import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserRegister() {
  const navigate = useNavigate();

  const [pharmacyName, setPharmacyName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [mapsLink, setMapsLink] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

const extractCoordinates = (url) => {

    const match = url.match(/@([-0-9.]+),([-0-9.]+)/);

    if (!match) {

        return null;

    }

    return {

        latitude: parseFloat(match[1]),

        longitude: parseFloat(match[2])

    };

};

 const handleRegister = async (e) => {

    e.preventDefault();

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const coordinates = extractCoordinates(mapsLink);

    if (!coordinates) {

        alert("Please paste a valid full Google Maps URL.");

        return;

    }

    try {

        const response = await fetch("http://127.0.0.1:5000/pharmacyregister", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                pharmacy_name: pharmacyName,
                owner_name: ownerName,
                license_number: licenseNumber,
                email: email,
                phone: phone,
                location: location,
                maps_link: mapsLink,
                latitude: coordinates.latitude,
                longitude: coordinates.longitude,
                password: password

            })

        });

        const result = await response.json();

        alert(result.message);

        if (result.status==="success"){

        navigate("/pharmacylogin");
        }

    } catch (error) {

        console.log(error);

        alert("Registration Failed");

    }

};


  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-lg border-0 rounded-4">

            <div className="card-body p-5">

              <h2 className="text-center text-success mb-4">
                Pharmacy Registration
              </h2>

              <form onSubmit={handleRegister}>

                <div className="mb-3">
                  <label className="form-label">Pharmacy Name</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Pharmacy Name"
                    value={pharmacyName}
                    onChange={(e) => setPharmacyName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                    <label className="form-label">Owner Name</label>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Owner Name"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">License Number</label>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter License Number"
                        value={licenseNumber}
                        onChange={(e) => setLicenseNumber(e.target.value)}
                        required
                    />
                </div>


                <div className="mb-3">
                  <label className="form-label">Email</label>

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
                  <label className="form-label">Phone Number</label>

                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Location</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Google Maps URL</label>

                  <input
                    type="url"
                    className="form-control"
                    placeholder="Paste Full Google Maps URL"
                    value={mapsLink}
                    onChange={(e) => setMapsLink(e.target.value)}
                    required
                  />

                  <small className="text-muted">
                    Paste the full Google Maps URL containing the coordinates.
                  </small>
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    Confirm Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-success w-100"
                >
                  Register
                </button>

              </form>

              <hr />

              <p className="text-center">
                Already have an account?
              </p>

              <button
                className="btn btn-outline-primary w-100"
                onClick={() => navigate("/pharmacylogin")}
              >
                Login
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default UserRegister;