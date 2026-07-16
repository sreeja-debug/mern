import { useEffect, useState } from "react";
import API from "../services/api";

function MyReservations() {
  const [reservations, setReservations] = useState([]);

  const fetchReservations = async () => {
    try {
      const res = await API.get("/reservations/my");
      setReservations(res.data.reservations);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const cancelReservation = async (id) => {
    try {
      await API.put(`/reservations/${id}/cancel`);

      alert("Reservation Cancelled");

      fetchReservations();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>My Reservations</h1>

      {reservations.length === 0 ? (
        <p>No Reservations Found</p>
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
              <strong>Table:</strong>{" "}
              {reservation.table.tableNumber}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {reservation.reservationDate.substring(0, 10)}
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

            {reservation.status === "Booked" && (
              <button
                onClick={() => cancelReservation(reservation._id)}
              >
                Cancel Reservation
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyReservations;