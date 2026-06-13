import { NavLink } from "react-router-dom";

function Sidebar() {

    return (

        <div className="list-group">

            <NavLink
                to="/dashboard"
                className="list-group-item list-group-item-action"
            >
                Dashboard
            </NavLink>

            <NavLink
                to="/equipment"
                className="list-group-item list-group-item-action"
            >
                Equipment
            </NavLink>

            <NavLink
                to="/borrowers"
                className="list-group-item list-group-item-action"
            >
                Borrowers
            </NavLink>

            <NavLink
                to="/transactions"
                className="list-group-item list-group-item-action"
            >
                Transactions
            </NavLink>

        </div>

    );

}

export default Sidebar;