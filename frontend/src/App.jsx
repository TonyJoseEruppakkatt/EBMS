import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Equipment from "./pages/Equipment";
import Borrowers from "./pages/Borrowers";
import Transactions from "./pages/Transactions";

import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";

function App() {

    return (

        <Routes>

            {/* Public Route */}

            <Route path="/" element={<Login />} />

            {/* Protected Routes */}

            <Route
                element={
                    <ProtectedRoute>
                        <MainLayout />
                    </ProtectedRoute>
                }
            >

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/equipment" element={<Equipment />} />

                <Route path="/borrowers" element={<Borrowers />} />

                <Route path="/transactions" element={<Transactions />} />

            </Route>

        </Routes>

    );

}

export default App;