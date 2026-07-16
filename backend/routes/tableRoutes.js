const express = require("express");

const router = express.Router();


const {
    createTable,
    getTables,
    getAvailableTables
} = require("../controllers/tableController");


const { protect, admin } = require("../middleware/authMiddleware");



// Admin creates table
router.post("/", protect, admin, createTable);


// Get all tables
router.get("/", getTables);


// Get available tables
router.get("/available", getAvailableTables);



module.exports = router;