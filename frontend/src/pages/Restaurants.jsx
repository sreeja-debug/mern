import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/restaurants.css";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);

  const [filters, setFilters] = useState({
    cuisine: "",
    location: "",
    rating: "",
    sort: "",
  });

  const fetchRestaurants = async () => {
    try {
      const res = await API.get("/restaurants");
      setRestaurants(res.data.restaurants);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const searchRestaurants = async () => {
    try {
      const res = await API.get("/restaurants/search", {
        params: filters,
      });

      setRestaurants(res.data.restaurants);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      {/* <h1>🍽 Restaurants</h1> */}

      {/* Search Section */}
      <div className="search-box">
        <h2>🔍 Search Restaurants</h2>

        <div className="search-grid">
          <input
            type="text"
            placeholder="🍛 Cuisine"
            value={filters.cuisine}
            onChange={(e) =>
              setFilters({ ...filters, cuisine: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="📍 Location"
            value={filters.location}
            onChange={(e) =>
              setFilters({ ...filters, location: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="⭐ Minimum Rating"
            value={filters.rating}
            onChange={(e) =>
              setFilters({ ...filters, rating: e.target.value })
            }
          />

          <select
            value={filters.sort}
            onChange={(e) =>
              setFilters({ ...filters, sort: e.target.value })
            }
          >
            <option value="">Sort By</option>
            <option value="rating">⭐ Highest Rating</option>
            <option value="name">🔤 Name</option>
          </select>
        </div>

        <div className="search-buttons">
          <button onClick={searchRestaurants}>Search</button>

          <button
            onClick={() => {
              setFilters({
                cuisine: "",
                location: "",
                rating: "",
                sort: "",
              });
              fetchRestaurants();
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Restaurant Cards */}
      {restaurants.length === 0 ? (
        <h2>No Restaurants Found</h2>
      ) : (
        <div className="restaurant-grid">
          {restaurants.map((restaurant) => (
            <div
              key={restaurant._id}
              className="restaurant-card"
            >
              <h2 className="restaurant-title">
                🍽 {restaurant.name}
              </h2>

              <p>📍 <strong>Location:</strong> {restaurant.location}</p>

              <p>🍛 <strong>Cuisine:</strong> {restaurant.cuisine}</p>

              <p>⭐ <strong>Rating:</strong> {restaurant.rating}</p>

              <p>🪑 <strong>Total Tables:</strong> {restaurant.totalTables}</p>

              <p>🕙 <strong>Opening:</strong> {restaurant.openingTime}</p>

              <p>🌙 <strong>Closing:</strong> {restaurant.closingTime}</p>

              <div style={{ marginTop: "18px" }}>
                <Link to={`/restaurants/${restaurant._id}`}>
                  <button>View Details</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Restaurants;