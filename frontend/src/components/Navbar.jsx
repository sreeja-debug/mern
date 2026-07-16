import { Link} from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ProfileDropdown from "./ProfileDropdown";
import "../styles/navbar.css";

function Navbar() {
  const { user} = useContext(AuthContext);
 

  return (
    <nav className="navbar">
      <h2 style={{ color: "white", margin: 0 }}>
        🍽 Restaurant Reservation
      </h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/restaurants">Restaurants</Link>

        {user && user.role === "customer" && (
          <>
            <Link to="/my-reservations">My Reservations</Link>
            <Link to="/customer-dashboard">Dashboard</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/admin-dashboard">Admin Dashboard</Link>
            <Link to="/add-restaurant">
    Add Restaurant
</Link>
            <Link to="/admin-reservations">
              Manage Reservations
            </Link>
          </>
        )}

        {user && (
          <Link to="/notifications">Notifications</Link>
        )}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user && <ProfileDropdown />}
      </div>
    </nav>
  );
}

export default Navbar;