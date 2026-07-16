const Table = require("../models/Table");
const Reservation = require("../models/Reservation");
const Restaurant = require("../models/Restaurant");

// Create Table (Admin)
const createTable = async (req, res) => {
    try {

        const { restaurant, tableNumber, capacity, status } = req.body;

        // Check if table already exists
        const existingTable = await Table.findOne({
            restaurant,
            tableNumber
        });

        if (existingTable) {
            return res.status(400).json({
                success: false,
                message: "Table number already exists for this restaurant"
            });
        }

        // Create table
        const table = await Table.create({
            restaurant,
            tableNumber,
            capacity,
            status
        });

        // Update totalTables in Restaurant
        const totalTables = await Table.countDocuments({
            restaurant
        });

        await Restaurant.findByIdAndUpdate(
            restaurant,
            {
                totalTables
            }
        );

        res.status(201).json({
            success: true,
            message: "Table added successfully",
            table
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// Get All Tables
const getTables = async (req, res) => {
    try {

        const tables = await Table.find()
            .populate("restaurant", "name");

        res.status(200).json(tables);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get Available Tables
const getAvailableTables = async (req, res) => {
    try {

        const { restaurant, reservationDate, timeSlot } = req.query;

        if (!restaurant || !reservationDate || !timeSlot) {
            return res.status(400).json({
                message: "Restaurant, date and time are required"
            });
        }

        // Find booked tables
        const bookedReservations = await Reservation.find({
            restaurant,
            reservationDate,
            timeSlot,
            status: "Booked"
        });

        const bookedTableIds = bookedReservations.map(
            reservation => reservation.table.toString()
        );

        // Find available tables
        const availableTables = await Table.find({
            restaurant,
            _id: {
                $nin: bookedTableIds
            }
        }).populate("restaurant", "name");

        res.status(200).json({
            success: true,
            tables: availableTables
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    createTable,
    getTables,
    getAvailableTables
};