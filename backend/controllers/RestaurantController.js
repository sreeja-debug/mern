const Restaurant = require("../models/Restaurant");


// Create Restaurant (Admin)
const createRestaurant = async (req, res) => {
    try {
const restaurant = await Restaurant.create({
    ...req.body,
    admin:req.user.id
});

        res.status(201).json({
            success: true,
            restaurant
        });

    } catch(error) {

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// Get All Restaurants (Customer)
const getRestaurants = async (req,res)=>{
    try{

        const restaurants = await Restaurant.find();

        res.status(200).json({
            success:true,
            restaurants
        });

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }
};



// Get Single Restaurant
const getRestaurantById = async(req,res)=>{
    try{

        const restaurant = await Restaurant.findById(req.params.id);


        if(!restaurant){
            return res.status(404).json({
                message:"Restaurant not found"
            });
        }


        res.status(200).json({
            success:true,
            restaurant
        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }
};




// Search & Filter Restaurants
const searchRestaurants = async (req, res) => {
    try {

        const {
            cuisine,
            location,
            rating,
            sort
        } = req.query;

        let filter = {};

        if (cuisine) {
            filter.cuisine = {
                $regex: cuisine,
                $options: "i"
            };
        }

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        if (rating) {
            filter.rating = {
                $gte: Number(rating)
            };
        }

        let query = Restaurant.find(filter);

        // Sort by highest rating
        if (sort === "rating") {
            query = query.sort({ rating: -1 });
        }

        // Sort alphabetically
        if (sort === "name") {
            query = query.sort({ name: 1 });
        }

        const restaurants = await query;

        res.status(200).json({
            success: true,
            restaurants
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


module.exports = {
    createRestaurant,
    getRestaurants,
    getRestaurantById,
    searchRestaurants
};