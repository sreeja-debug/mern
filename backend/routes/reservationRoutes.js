const express = require("express");
const router = express.Router();


const {
    createReservation,
    getReservations,
    getMyReservations,
    cancelReservation,
    updateReservationStatus
} = require("../controllers/reservationController");


const { protect, admin } = require("../middleware/authMiddleware");



// Customer creates reservation
router.post("/", protect, createReservation);


// Customer gets own reservations
router.get("/my", protect, getMyReservations);


// Admin gets all reservations
router.get("/", protect, admin, getReservations);
router.put("/:id/status", protect, admin, updateReservationStatus);
router.put("/:id/cancel", protect, cancelReservation);

module.exports = router;