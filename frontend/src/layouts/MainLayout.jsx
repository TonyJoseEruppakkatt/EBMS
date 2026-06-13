import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function MainLayout() {

    return (

        <div>

            <Navbar />

            <div className="container-fluid">

                <div className="row">

                    <div className="col-md-2 mt-3">

                        <Sidebar />

                    </div>

                    <div className="col-md-10 mt-3">

                        <Outlet />

                    </div>

                </div>

            </div>

        </div>

    );

}

export default MainLayout;