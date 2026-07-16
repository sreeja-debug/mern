import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard/admin");
      setDashboard(res.data.dashboard);
    } catch (error) {
      console.log(error);
    }
  };

  if (!dashboard) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,250px)",
          gap: "20px",
        }}
      >
        <div style={{ border: "1px solid gray", padding: "20px" }}>
          <h3>Total Restaurants</h3>
          <h2>{dashboard.totalRestaurants}</h2>
        </div>

        <div style={{ border: "1px solid gray", padding: "20px" }}>
          <h3>Total Reservations</h3>
          <h2>{dashboard.totalReservations}</h2>
        </div>

        <div style={{ border: "1px solid gray", padding: "20px" }}>
          <h3>Today's Reservations</h3>
          <h2>{dashboard.todayReservations}</h2>
        </div>

        <div style={{ border: "1px solid gray", padding: "20px" }}>
          <h3>Booked Reservations</h3>
          <h2>{dashboard.bookedReservations}</h2>
        </div>

        <div style={{ border: "1px solid gray", padding: "20px" }}>
          <h3>Cancelled Reservations</h3>
          <h2>{dashboard.cancelledReservations}</h2>
        </div>

        <div style={{ border: "1px solid gray", padding: "20px" }}>
          <h3>Peak Booking Time</h3>
          <h2>{dashboard.peakBookingTime}</h2>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;