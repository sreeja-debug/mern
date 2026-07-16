import { useEffect, useState } from "react";
import API from "../services/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications");
      setNotifications(res.data.notifications);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await API.put(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Notifications</h1>

      {notifications.length === 0 ? (
        <h3>No Notifications</h3>
      ) : (
        notifications.map((notification) => (
          <div
            key={notification._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "15px",
             backgroundColor: notification.isRead ? "#f5f5f5" : "#fff8dc",
            }}
          >
            <p>{notification.message}</p>

            <p>
              <strong>Status:</strong>{" "}
              {notification.isRead ? "Read" : "Unread"}
            </p>

            {!notification.isRead && (
              <button onClick={() => markAsRead(notification._id)}>
                Mark as Read
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Notifications;