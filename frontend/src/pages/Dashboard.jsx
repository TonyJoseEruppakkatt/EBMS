import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {

    const [dashboardData, setDashboardData] = useState({

        totalEquipment: 0,
        totalBorrowers: 0,
        activeBorrowings: 0,
        returnedItems: 0,
        equipmentAvailable: 0

    });

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const fetchDashboardData = async () => {

        try {

            const response = await API.get("/dashboard");

            console.log(response.data);

            setDashboardData(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container">

            <h2 className="mb-4">

                Dashboard

            </h2>

            <div className="row">

                <div className="col-md-4 mb-3">

                    <div className="card text-center shadow">

                        <div className="card-body">

                            <h5>Total Equipment</h5>

                            <h2>{dashboardData.totalEquipment}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-3">

                    <div className="card text-center shadow">

                        <div className="card-body">

                            <h5>Total Borrowers</h5>

                            <h2>{dashboardData.totalBorrowers}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-3">

                    <div className="card text-center shadow">

                        <div className="card-body">

                            <h5>Active Borrowings</h5>

                            <h2>{dashboardData.activeBorrowings}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-3">

                    <div className="card text-center shadow">

                        <div className="card-body">

                            <h5>Returned Items</h5>

                            <h2>{dashboardData.returnedItems}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-3">

                    <div className="card text-center shadow">

                        <div className="card-body">

                            <h5>Equipment Available</h5>

                            <h2>{dashboardData.equipmentAvailable}</h2>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;