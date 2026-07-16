import { useEffect, useState } from "react";
import API from "../services/api";

function AdminReservations() {
  const [reservations, setReservations] = useState([]);

  const fetchReservations = async () => {
    try {
      const res = await API.get("/reservations");
      setReservations(res.data.reservations);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/reservations/${id}/status`, {
        status,
      });

      alert("Status Updated");

      fetchReservations();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Manage Reservations</h1>

      {reservations.length === 0 ? (
        <h3>No Reservations Found</h3>
      ) : (
        reservations.map((reservation) => (
          <div
            key={reservation._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "20px",
            }}
          >
            <h2>{reservation.restaurant.name}</h2>

            <p>
              <strong>Customer:</strong>{" "}
              {reservation.user.name}
            </p>

            <p>
              <strong>Table:</strong>{" "}
              {reservation.table.tableNumber}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {reservation.reservationDate.substring(0,10)}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {reservation.timeSlot}
            </p>

            <p>
              <strong>Guests:</strong>{" "}
              {reservation.guests}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {reservation.status}
            </p>

            <select
  value={reservation.status}
  onChange={(e) =>
    updateStatus(reservation._id, e.target.value)
  }
>
  <option value="Booked">Booked</option>
  <option value="Completed">Completed</option>
  <option value="Cancelled">Cancelled</option>
</select>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminReservations;