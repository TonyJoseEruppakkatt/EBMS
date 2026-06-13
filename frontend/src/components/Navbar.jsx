import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout = () => {

        // Remove token from localStorage
        localStorage.removeItem("token");

        // Redirect to Login page
        navigate("/");

    };

    return (

        <nav className="navbar navbar-dark bg-primary">

            <div className="container-fluid">

                <span className="navbar-brand">

                    Equipment Borrowing Management System

                </span>

                <button

                    className="btn btn-light"

                    onClick={handleLogout}

                >

                    Logout

                </button>

            </div>

        </nav>

    );

}

export default Navbar;