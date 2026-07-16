import { useEffect, useState } from "react";
import API from "../services/api";

function CustomerDashboard() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard/user");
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
      <h1>Customer Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,250px)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            border: "1px solid gray",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <h3>Total Bookings</h3>
          <h1>{dashboard.totalBookings}</h1>
        </div>

        <div
          style={{
            border: "1px solid gray",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <h3>Upcoming Reservations</h3>
          <h1>{dashboard.upcomingReservations}</h1>
        </div>

        <div
          style={{
            border: "1px solid gray",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <h3>Completed Reservations</h3>
          <h1>{dashboard.completedReservations}</h1>
        </div>

        <div
          style={{
            border: "1px solid gray",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <h3>Cancelled Reservations</h3>
          <h1>{dashboard.cancelledReservations}</h1>
        </div>
      </div>
    </div>
  );
}

export default CustomerDashboard;