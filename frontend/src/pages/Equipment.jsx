import { useEffect, useState } from "react";
import API from "../services/api";

function Equipment() {

    const [equipmentList, setEquipmentList] = useState([]);
    const [equipmentData, setEquipmentData] = useState({

    equipmentName: "",

    category: "",

    serialNumber: "",

    availableQuantity: "",

    status: "Available"

    });
    const [editId, setEditId] = useState(null);

    useEffect(() => {

        fetchEquipment();

    }, []);

    const fetchEquipment = async () => {

        try {

            const response = await API.get("/equipment");

            console.log(response.data);

            setEquipmentList(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };
    const handleDelete = async (id) => {

    const confirmDelete = window.confirm(

        "Are you sure you want to delete this equipment?"

    );

    if (!confirmDelete) {

        return;

    }

    try {

        await API.delete(`/equipment/${id}`);

        fetchEquipment();

    }

    catch (error) {

        console.log(error);

    }

    };
    const handleEdit = (equipment) => {

        setEquipmentData({

            equipmentName: equipment.equipmentName,
            category: equipment.category,
            serialNumber: equipment.serialNumber,
            availableQuantity: equipment.availableQuantity,
            status: equipment.status

        });

        setEditId(equipment._id);
        // setEditId(null);

    };
    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

       if (editId) {

            await API.put(

                `/equipment/${editId}`,

                equipmentData

            );

        }
        else {

            await API.post(

                "/equipment",

                equipmentData

            );

        }

        alert("Equipment Added Successfully");

        fetchEquipment();

        setEquipmentData({

            equipmentName: "",

            category: "",

            serialNumber: "",

            availableQuantity: "",

            status: "Available"

        });

    }

    catch (error) {

        console.log(error);

    }

    };
    return (

        <div className="container">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Equipment Management</h2>

                <button className="btn btn-primary">

                    Add Equipment

                </button>

            </div>
            <form onSubmit={handleSubmit}>

                <div className="row mb-4">

                    <div className="col-md-3">

                        <input

                            className="form-control"

                            placeholder="Equipment Name"

                            value={equipmentData.equipmentName}

                            onChange={(e) =>

                                setEquipmentData({

                                    ...equipmentData,

                                    equipmentName: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-2">

                        <input

                            className="form-control"

                            placeholder="Category"

                            value={equipmentData.category}

                            onChange={(e) =>

                                setEquipmentData({

                                    ...equipmentData,

                                    category: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-2">

                        <input

                            className="form-control"

                            placeholder="Serial Number"

                            value={equipmentData.serialNumber}

                            onChange={(e) =>

                                setEquipmentData({

                                    ...equipmentData,

                                    serialNumber: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-2">

                        <input

                            type="number"

                            className="form-control"

                            placeholder="Quantity"

                            value={equipmentData.availableQuantity}

                            onChange={(e) =>

                                setEquipmentData({

                                    ...equipmentData,

                                    availableQuantity: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-2">

                        <select

                            className="form-select"

                            value={equipmentData.status}

                            onChange={(e) =>

                                setEquipmentData({

                                    ...equipmentData,

                                    status: e.target.value

                                })

                            }

                        >

                            <option>Available</option>

                            <option>Maintenance</option>

                            <option>Retired</option>

                        </select>

                    </div>

                    <div className="col-md-1">

                        <button

                        className="btn btn-success w-100"

                        type="submit"

                        >

                        {editId ? "Update" : "Save"}

                        </button>

                    </div>

                </div>

            </form>

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Category</th>

                        <th>Serial Number</th>

                        <th>Quantity</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        equipmentList.map((equipment) => (

                            <tr key={equipment._id}>

                                <td>{equipment.equipmentName}</td>

                                <td>{equipment.category}</td>

                                <td>{equipment.serialNumber}</td>

                                <td>{equipment.availableQuantity}</td>

                                <td>{equipment.status}</td>
                                <td>

                                <button

                                className="btn btn-warning btn-sm me-2"

                                onClick={() => handleEdit(equipment)}

                                >

                                Edit

                                </button>

                                <button

                                className="btn btn-danger btn-sm"

                                onClick={() => handleDelete(equipment._id)}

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

    );

}

export default Equipment;