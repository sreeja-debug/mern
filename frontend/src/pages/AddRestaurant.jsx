import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";

function AddRestaurant() {

    const navigate = useNavigate();

    const [form,setForm]=useState({

        name:"",
        location:"",
        cuisine:"",
        rating:"",
        totalTables:"",
        openingTime:"",
        closingTime:""

    });

    const handleChange=(e)=>{

        setForm({

            ...form,
            [e.target.name]:e.target.value

        });

    };

    const handleSubmit=async(e)=>{

        e.preventDefault();

        try{

            await API.post("/restaurants",form);

            alert("Restaurant Added Successfully");

            navigate("/restaurants");

        }catch(error){

            alert(error.response?.data?.message);

        }

    };

    return(

        <div className="auth-container">

            <div className="auth-card">

                <h1>🍽 Add Restaurant</h1>

                <form onSubmit={handleSubmit}>

                    <input
                    name="name"
                    placeholder="Restaurant Name"
                    onChange={handleChange}
                    />

                    <input
                    name="location"
                    placeholder="Location"
                    onChange={handleChange}
                    />

                    <input
                    name="cuisine"
                    placeholder="Cuisine"
                    onChange={handleChange}
                    />

                    <input
                    name="rating"
                    type="number"
                    step="0.1"
                    placeholder="Rating"
                    onChange={handleChange}
                    />

                    <input
                    name="totalTables"
                    type="number"
                    placeholder="Total Tables"
                    onChange={handleChange}
                    />

                    <input
                    name="openingTime"
                    placeholder="Opening Time (10:00 AM)"
                    onChange={handleChange}
                    />

                    <input
                    name="closingTime"
                    placeholder="Closing Time (10:00 PM)"
                    onChange={handleChange}
                    />

                    <button>
                        Add Restaurant
                    </button>

                </form>

            </div>

        </div>

    );

}

export default AddRestaurant;