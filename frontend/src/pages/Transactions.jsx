import { useEffect, useState } from "react";
import API from "../services/api";

function Transactions() {

    const [borrowers, setBorrowers] = useState([]);
    const [equipmentList, setEquipmentList] = useState([]);
    const [transactions, setTransactions] = useState([]);

    const [transactionData, setTransactionData] = useState({

        borrower: "",
        equipment: "",
        quantity: "",
        borrowDate: "",
        expectedReturnDate: ""

    });

    useEffect(() => {

        fetchBorrowers();
        fetchEquipment();
        fetchTransactions();

    }, []);

    const fetchBorrowers = async () => {

        try {

            const response = await API.get("/borrower");

            setBorrowers(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const fetchEquipment = async () => {

        try {

            const response = await API.get("/equipment");

            setEquipmentList(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const fetchTransactions = async () => {

        try {

            const response = await API.get("/transaction");

            setTransactions(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };
    const handleBorrow = async () => {

    try {

        await API.post(

            "/transaction/borrow",

            transactionData

        );

        alert("Equipment Borrowed Successfully");

        fetchTransactions();

        fetchEquipment();

        setTransactionData({

            borrower: "",

            equipment: "",

            quantity: "",

            borrowDate: "",

            expectedReturnDate: ""

        });

    }

    catch (error) {

        alert(

            error.response?.data?.message ||

            "Borrow Failed"

        );

    }

};
const handleReturn = async (id) => {

    try {

        await API.put(

            `/transaction/return/${id}`

        );

        alert("Equipment Returned Successfully");

        fetchTransactions();

        fetchEquipment();

    }

    catch (error) {

        console.log(error);

    }

};
    return (

        <div className="container">

            <h2 className="mb-4">

                Borrow Equipment

            </h2>

            <div className="row mb-4">

                <div className="col-md-3">

                    <select

                        className="form-select"

                        value={transactionData.borrower}

                        onChange={(e) =>

                            setTransactionData({

                                ...transactionData,

                                borrower: e.target.value

                            })

                        }

                    >

                        <option value="">

                            Select Borrower

                        </option>

                        {

                            borrowers.map((borrower) => (

                                <option

                                    key={borrower._id}

                                    value={borrower._id}

                                >

                                    {borrower.name}

                                </option>

                            ))

                        }

                    </select>

                </div>

                <div className="col-md-3">

                    <select

                        className="form-select"

                        value={transactionData.equipment}

                        onChange={(e) =>

                            setTransactionData({

                                ...transactionData,

                                equipment: e.target.value

                            })

                        }

                    >

                        <option value="">

                            Select Equipment

                        </option>

                        {

                            equipmentList.map((equipment) => (

                                <option

                                    key={equipment._id}

                                    value={equipment._id}

                                >

                                    {equipment.equipmentName}

                                </option>

                            ))

                        }

                    </select>

                </div>

                <div className="col-md-2">

                    <input

                        type="number"

                        className="form-control"

                        placeholder="Quantity"

                        value={transactionData.quantity}

                        onChange={(e) =>

                            setTransactionData({

                                ...transactionData,

                                quantity: e.target.value

                            })

                        }

                    />

                </div>

                <div className="col-md-2">

                    <input

                        type="date"

                        className="form-control"

                        value={transactionData.borrowDate}

                        onChange={(e) =>

                            setTransactionData({

                                ...transactionData,

                                borrowDate: e.target.value

                            })

                        }

                    />

                </div>

                <div className="col-md-2">

                    <input

                        type="date"

                        className="form-control"

                        value={transactionData.expectedReturnDate}

                        onChange={(e) =>

                            setTransactionData({

                                ...transactionData,

                                expectedReturnDate: e.target.value

                            })

                        }

                    />

                </div>
                <div className="col-md-2">

                    <button

                        className="btn btn-primary w-100"

                        onClick={handleBorrow}

                    >

                        Borrow

                    </button>

                </div>
                

            </div>
            <h3 className="mt-5 mb-3">

                Borrow History

            </h3>

            <table className="table table-bordered table-striped">

                <thead>

                    <tr>

                        <th>Borrower</th>

                        <th>Equipment</th>

                        <th>Quantity</th>

                        <th>Borrow Date</th>

                        <th>Expected Return</th>

                        <th>Status</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        transactions.map((transaction) => (

                            <tr key={transaction._id}>

                                <td>

                                    {transaction.borrower?.name}

                                </td>

                                <td>

                                    {transaction.equipment?.equipmentName}

                                </td>

                                <td>

                                    {transaction.quantity}

                                </td>

                                <td>

                                    {transaction.borrowDate?.substring(0, 10)}

                                </td>

                                <td>

                                    {transaction.expectedReturnDate?.substring(0, 10)}

                                </td>

                                <td>

                                    {transaction.status}

                                </td>
                                <td>

                                    {

                                        transaction.status === "Borrowed" && (

                                            <button

                                                className="btn btn-success btn-sm"

                                                onClick={() => handleReturn(transaction._id)}

                                            >

                                                Return

                                            </button>

                                        )

                                    }

                                </td>
                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Transactions;