import { Link } from "react-router-dom";
import "../styles/global.css";

function Home() {
  return (
    <div className="container">

      <div
        style={{
          textAlign:"center",
          padding:"100px 20px"
        }}
      >
        <h1>🍽 BookMyTable</h1>

        <h2
          style={{
            marginBottom:"25px",
            fontWeight:"400"
          }}
        >
          Discover amazing restaurants and reserve your table in seconds.
        </h2>

        <Link to="/restaurants">
          <button>
            Explore Restaurants
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Home;