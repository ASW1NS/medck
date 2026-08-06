import React, { useEffect, useState } from "react";

function ManageMedicine() {

    const [medicines, setMedicines] = useState([]);
    const [search, setSearch] = useState("");

    const [editId, setEditId] = useState("");

    const [editMedicineName, setEditMedicineName] = useState("");
    const [editCompany, setEditCompany] = useState("");
    const [editPrice, setEditPrice] = useState("");
    const [editQuantity, setEditQuantity] = useState("");

    const pharmacy = JSON.parse(localStorage.getItem("pharmacy"));

    useEffect(() => {

        fetchMedicines();

    }, [search]);

    const fetchMedicines = async () => {

        try {

            const response = await fetch("http://127.0.0.1:5000/viewmedicine", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    pharmacy_id: pharmacy.id,
                    search: search


                })

            });

            const result = await response.json();

            setMedicines(result);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load medicines.");

        }

    };

     const openEditModal = (medicine) => {

        setEditId(medicine.id);
        setEditMedicineName(medicine.medicine_name);
        setEditCompany(medicine.company);
        setEditPrice(medicine.price);
        setEditQuantity(medicine.quantity);

    };

    const updateMedicine = async () => {

    try {

        const response = await fetch("http://127.0.0.1:5000/updatemedicine", {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                id: editId,
                medicine_name: editMedicineName,
                company: editCompany,
                price: editPrice,
                quantity: editQuantity

            })

        });

        const result = await response.json();

        alert(result.message);

        fetchMedicines();

        document.querySelector("#editModal .btn-close").click();

    }

    catch (error) {

        console.log(error);

        alert("Update Failed");

    }

};

const deleteMedicine = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this medicine?"
    );

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch("http://127.0.0.1:5000/deletemedicine", {

            method: "DELETE",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                id: id

            })

        });

        const result = await response.json();

        alert(result.message);

        fetchMedicines();

    }

    catch (error) {

        console.log(error);

        alert("Delete Failed");

    }

};

    return (

        <div className="container mt-5">

            <h2 className="text-center text-success fw-bold mb-4">
                Manage Medicines
            </h2>

            <p className="text-center text-secondary mb-4">
                View, update and delete medicines from your inventory.
            </p>

            <div className="mb-4">
                
                <input
                    
                    type="text"
                    className="form-control"
                    placeholder="🔍 Search medicine..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            <div className="table-responsive">

                <table className="table table-bordered table-hover shadow">

                    <thead className="table-success">

                        <tr>

                            <th>SL No</th>
                            <th>Medicine Name</th>
                            <th>Company</th>
                            <th>Price (₹)</th>
                            <th>Quantity</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            medicines.length === 0 ?

                                <tr>

                                    <td colSpan="6" className="text-center">

                                        No medicines found.

                                    </td>

                                </tr>

                                :

                                medicines.map((medicine, index) => (

                                    <tr key={medicine.id}>

                                        <td>{index + 1}</td>

                                        <td>{medicine.medicine_name}</td>

                                        <td>{medicine.company}</td>

                                        <td>{medicine.price}</td>

                                        <td>{medicine.quantity}</td>

                                        <td>

                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                data-bs-toggle="modal"
                                                data-bs-target="#editModal"
                                                onClick={() => openEditModal(medicine)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => deleteMedicine(medicine.id)}
                                                

                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

            </div>
            <div
    className="modal fade"
    id="editModal"
    tabIndex="-1"
>

    <div className="modal-dialog">

        <div className="modal-content">

            <div className="modal-header">

                <h5 className="modal-title">

                    Update Medicine

                </h5>

                <button
                    className="btn-close"
                    data-bs-dismiss="modal"
                ></button>

            </div>

            <div className="modal-body">

                <div className="mb-3">

                    <label>Medicine Name</label>

                    <input
                        type="text"
                        className="form-control"
                        value={editMedicineName}
                        onChange={(e) =>
                            setEditMedicineName(e.target.value)
                        }
                    />

                </div>

                <div className="mb-3">

                    <label>Company</label>

                    <input
                        type="text"
                        className="form-control"
                        value={editCompany}
                        onChange={(e) =>
                            setEditCompany(e.target.value)
                        }
                    />

                </div>

                <div className="mb-3">

                    <label>Price</label>

                    <input
                        type="number"
                        className="form-control"
                        value={editPrice}
                        onChange={(e) =>
                            setEditPrice(e.target.value)
                        }
                    />

                </div>

                <div className="mb-3">

                    <label>Quantity</label>

                    <input
                        type="number"
                        className="form-control"
                        value={editQuantity}
                        onChange={(e) =>
                            setEditQuantity(e.target.value)
                        }
                    />

                </div>

            </div>

            <div className="modal-footer">

                <button
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                >
                    Cancel
                </button>

                <button
                    className="btn btn-success"
                    onClick={updateMedicine}
                >
                    Update
                </button>

            </div>

        </div>

    </div>

</div>

        </div>

    );

}

export default ManageMedicine;