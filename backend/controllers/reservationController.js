const Reservation = require("../models/Reservation");
const Notification = require("../models/Notification");
const Restaurant = require("../models/Restaurant");

// Create Reservation (Customer)
const createReservation = async (req, res) => {
  try {
    const {
      restaurant,
      table,
      reservationDate,
      timeSlot,
      guests,
    } = req.body;

    const user = req.user.id;

    // Check if table is already booked
    const existingReservation = await Reservation.findOne({
      table,
      reservationDate,
      timeSlot,
      status: "Booked",
    });

    if (existingReservation) {
      return res.status(400).json({
        message: "Table already booked for this time slot",
      });
    }

    // Create reservation
    const reservation = await Reservation.create({
      user,
      restaurant,
      table,
      reservationDate,
      timeSlot,
      guests,
      status: "Booked",
    });

    // Notification for Customer
    await Notification.create({
      user: user,
      message: `Your reservation for ${reservationDate} at ${timeSlot} has been booked successfully.`,
    });

    // Notification for Restaurant Admin
    const restaurantData = await Restaurant.findById(restaurant);

    await Notification.create({
      user: restaurantData.admin,
      message: `A new reservation has been made for ${restaurantData.name} on ${reservationDate} at ${timeSlot}.`,
    });

    res.status(201).json({
      success: true,
      message: "Reservation Successful",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin gets all reservations
const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate("user", "name email")
      .populate("restaurant", "name")
      .populate("table", "tableNumber");

    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Customer gets own reservations
const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      user: req.user.id,
    })
      .populate("restaurant", "name")
      .populate("table", "tableNumber");

    res.status(200).json({
      success: true,
      reservations,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Cancel Reservation
const cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({
        message: "Reservation not found",
      });
    }

    // Customer can cancel only their own reservation
    if (reservation.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can cancel only your reservation",
      });
    }

    reservation.status = "Cancelled";
    await reservation.save();

    res.status(200).json({
      success: true,
      message: "Reservation Cancelled Successfully",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin updates reservation status
const updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({
        message: "Reservation not found",
      });
    }

    reservation.status = status;
    await reservation.save();

    res.status(200).json({
      success: true,
      message: "Reservation status updated",
      reservation,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createReservation,
  getReservations,
  getMyReservations,
  cancelReservation,
  updateReservationStatus,
};