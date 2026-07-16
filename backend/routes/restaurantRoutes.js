const express = require("express");
const router = express.Router();


const {
    createRestaurant,
    getRestaurants,
    getRestaurantById,
    searchRestaurants
} = require("../controllers/RestaurantController");


const { protect, admin } = require("../middleware/authMiddleware");



// Admin creates restaurant
router.post("/", protect, admin, createRestaurant);


// Customer views all restaurants
router.get("/", getRestaurants);


// Search restaurants
router.get("/search", searchRestaurants);


// Get single restaurant
router.get("/:id", getRestaurantById);



module.exports = router;