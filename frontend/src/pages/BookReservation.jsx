import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function BookReservation() {

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const restaurantId = searchParams.get("restaurant");

  const [form, setForm] = useState({
    reservationDate: "",
    timeSlot: "",
    guests: "",
    table: "",
  });

  const [tables, setTables] = useState([]);

  // Fetch available tables
  const fetchTables = async () => {

    if (
      !form.reservationDate ||
      !form.timeSlot
    )
      return;

    try {

      const res = await API.get("/tables/available", {
        params: {
          restaurant: restaurantId,
          reservationDate: form.reservationDate,
          timeSlot: form.timeSlot,
        },
      });

      setTables(res.data.tables);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTables();
  }, [form.reservationDate, form.timeSlot]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post("/reservations", {
        restaurant: restaurantId,
        table: form.table,
        reservationDate: form.reservationDate,
        timeSlot: form.timeSlot,
        guests: form.guests,
      });

      alert("Reservation Successful");

      navigate("/my-reservations");

    } catch (error) {

      alert(error.response?.data?.message);

    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Book Reservation</h1>

      <form onSubmit={handleSubmit}>

        <label>Date</label>

        <br />

        <input
          type="date"
          name="reservationDate"
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Time Slot</label>

        <br />

        <select
          name="timeSlot"
          onChange={handleChange}
          required
        >
          <option value="">Select Time</option>

          <option>10:00 AM</option>
          <option>11:00 AM</option>
          <option>12:00 PM</option>
          <option>1:00 PM</option>
          <option>2:00 PM</option>
          <option>3:00 PM</option>
          <option>4:00 PM</option>
          <option>5:00 PM</option>
          <option>6:00 PM</option>
          <option>7:00 PM</option>
          <option>8:00 PM</option>

        </select>

        <br />
        <br />

        <label>Guests</label>

        <br />

        <input
          type="number"
          name="guests"
          min="1"
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Available Tables</label>

        <br />

        <select
          name="table"
          onChange={handleChange}
          required
        >

          <option value="">Select Table</option>

          {tables.map((table) => (

            <option
              key={table._id}
              value={table._id}
            >
              Table {table.tableNumber} (Capacity {table.capacity})
            </option>

          ))}

        </select>

        <br />
        <br />

        <button type="submit">
          Book Reservation
        </button>

      </form>

    </div>
  );
}

export default BookReservation;