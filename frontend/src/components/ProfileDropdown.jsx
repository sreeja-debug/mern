import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProfileDropdown() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "#ff9800",
          color: "white",
          border: "none",
          padding: "8px 14px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        👤 {user?.name} ▼
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "45px",
            right: 0,
            width: "260px",
            background: "#fff",
            borderRadius: "10px",
            padding: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            zIndex: 1000,
            color: "#333",
          }}
        >
          <h3>{user?.name}</h3>

          <p>
            <strong>Email:</strong> {user?.email}
          </p>

          <p>
            <strong>Role:</strong> {user?.role}
          </p>

          <hr />

          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "10px",
              background: "#e53935",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileDropdown;