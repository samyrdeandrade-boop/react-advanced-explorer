import { NavLink } from "react-router-dom";

function Navigation() {
    return (
        <nav className="navigation">
            <NavLink to="/">Dashboard</NavLink>

            <NavLink to="/reports">Reports</NavLink>

            <NavLink to="/settings">Settings</NavLink>
        </nav>
    );
}

export default Navigation;