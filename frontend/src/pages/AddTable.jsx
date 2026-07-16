import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function AddTable() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    tableNumber: "",
    capacity: "",
    status: "Available",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post("/tables", {
        restaurant: id,
        tableNumber: form.tableNumber,
        capacity: form.capacity,
        status: form.status,
      });

      alert("Table Added Successfully");

      setForm({
        tableNumber: "",
        capacity: "",
        status: "Available",
      });

    } catch (error) {

      alert(error.response?.data?.message || "Failed to Add Table");

    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>Add Table</h1>

        <p className="auth-subtitle">
          Add tables for this restaurant
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="number"
            name="tableNumber"
            placeholder="Table Number"
            value={form.tableNumber}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="capacity"
            placeholder="Capacity"
            value={form.capacity}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Available">Available</option>
            <option value="Reserved">Reserved</option>
          </select>

          <button type="submit">
            Add Table
          </button>

        </form>

        <br />

        <button onClick={() => navigate(`/restaurants/${id}`)}>
          Done
        </button>

      </div>
    </div>
  );
}

export default AddTable;