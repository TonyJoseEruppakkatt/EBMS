import { useEffect, useState } from "react";
import API from "../services/api";

function Borrowers() {

    const [borrowerList, setBorrowerList] = useState([]);

    const [borrowerData, setBorrowerData] = useState({

        name: "",
        email: "",
        phoneNumber: "",
        department: ""

    });

    const [editId, setEditId] = useState(null);

    useEffect(() => {

        fetchBorrowers();

    }, []);

    const fetchBorrowers = async () => {

        try {

            const response = await API.get("/borrower");

            setBorrowerList(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editId) {

                await API.put(

                    `/borrower/${editId}`,

                    borrowerData

                );

                alert("Borrower Updated Successfully");

            }

            else {

                await API.post(

                    "/borrower",

                    borrowerData

                );

                alert("Borrower Added Successfully");

            }

            fetchBorrowers();

            setBorrowerData({

                name: "",
                email: "",
                phoneNumber: "",
                department: ""

            });

            setEditId(null);

        }

        catch (error) {

            console.log(error);

        }

    };

    const handleEdit = (borrower) => {

        setBorrowerData({

            name: borrower.name,
            email: borrower.email,
            phoneNumber: borrower.phoneNumber,
            department: borrower.department

        });

        setEditId(borrower._id);

    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this borrower?"

        );

        if (!confirmDelete) {

            return;

        }

        try {

            await API.delete(`/borrower/${id}`);

            fetchBorrowers();

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container">

            <h2 className="mb-4">

                Borrower Management

            </h2>

            <form onSubmit={handleSubmit}>

                <div className="row mb-4">

                    <div className="col-md-3">

                        <input

                            className="form-control"

                            placeholder="Name"

                            value={borrowerData.name}

                            onChange={(e) =>

                                setBorrowerData({

                                    ...borrowerData,

                                    name: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-3">

                        <input

                            className="form-control"

                            placeholder="Email"

                            value={borrowerData.email}

                            onChange={(e) =>

                                setBorrowerData({

                                    ...borrowerData,

                                    email: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-2">

                        <input

                            className="form-control"

                            placeholder="Phone"

                            value={borrowerData.phoneNumber}

                            onChange={(e) =>

                                setBorrowerData({

                                    ...borrowerData,

                                    phoneNumber: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-2">

                        <input

                            className="form-control"

                            placeholder="Department"

                            value={borrowerData.department}

                            onChange={(e) =>

                                setBorrowerData({

                                    ...borrowerData,

                                    department: e.target.value

                                })

                            }

                        />

                    </div>

                    <div className="col-md-2">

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

                        <th>Email</th>

                        <th>Phone</th>

                        <th>Department</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        borrowerList.map((borrower) => (

                            <tr key={borrower._id}>

                                <td>{borrower.name}</td>

                                <td>{borrower.email}</td>

                                <td>{borrower.phoneNumber}</td>

                                <td>{borrower.department}</td>

                                <td>

                                    <button

                                        className="btn btn-warning btn-sm me-2"

                                        onClick={() => handleEdit(borrower)}

                                    >

                                        Edit

                                    </button>

                                    <button

                                        className="btn btn-danger btn-sm"

                                        onClick={() => handleDelete(borrower._id)}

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

export default Borrowers;