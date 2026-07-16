import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function RestaurantDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    getRestaurant();
  }, []);

  const getRestaurant = async () => {
    try {
      const res = await API.get(`/restaurants/${id}`);
      setRestaurant(res.data.restaurant);
    } catch (error) {
      console.log(error);
    }
  };

  if (!restaurant) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>{restaurant.name}</h1>

      <hr />

      <p>
        <strong>Location:</strong> {restaurant.location}
      </p>

      <p>
        <strong>Cuisine:</strong> {restaurant.cuisine}
      </p>

      <p>
        <strong>Rating:</strong> ⭐ {restaurant.rating}
      </p>

      <p>
        <strong>Total Tables:</strong> {restaurant.totalTables}
      </p>

      <p>
        <strong>Opening Time:</strong> {restaurant.openingTime}
      </p>

      <p>
        <strong>Closing Time:</strong> {restaurant.closingTime}
      </p>

      <br />

      <Link to={`/book?restaurant=${restaurant._id}`}>
        <button>Book Reservation</button>
      </Link>

      {user?.role === "admin" && (
        <>
          <br />
          <br />

          <Link to={`/restaurants/${restaurant._id}/add-table`}>
            <button>Add Tables</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default RestaurantDetails;