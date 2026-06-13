import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    // State for Email
    const [email, setEmail] = useState("");

    // State for Password
    const [password, setPassword] = useState("");

    // Hook used for page navigation
    const navigate = useNavigate();

    // Function called when Login button is clicked
    const handleLogin = async (e) => {

        // Prevent page refresh
        e.preventDefault();

        try {

            // Send login request to backend
            const response = await API.post("/auth/login", {
                email,
                password
            });

            // Print response in browser console
            console.log(response.data);

            // Save JWT token in localStorage
            localStorage.setItem("token", response.data.token);

            // Optional success message
            alert("Login Successful");

            // Navigate to Dashboard page
            navigate("/dashboard");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message || "Login Failed"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h3 className="text-center mb-4">
                            Equipment Borrowing Management System
                        </h3>

                        <form onSubmit={handleLogin}>

                            <div className="mb-3">

                                <label className="form-label">
                                    Email
                                </label>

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

                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Login
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;