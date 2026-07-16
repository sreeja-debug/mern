const Restaurant = require("../models/Restaurant");
const Reservation = require("../models/Reservation");

// ======================
// Admin Dashboard
// ======================
const adminDashboard = async (req, res) => {
    try {

        // Get all restaurants created by this admin
        const restaurants = await Restaurant.find({
            admin: req.user.id
        });

        const totalRestaurants = restaurants.length;

        // Extract restaurant IDs
        const restaurantIds = restaurants.map(restaurant => restaurant._id);

        // Total reservations
        const totalReservations = await Reservation.countDocuments({
            restaurant: { $in: restaurantIds }
        });

        // Booked reservations
        const bookedReservations = await Reservation.countDocuments({
            restaurant: { $in: restaurantIds },
            status: "Booked"
        });

        // Cancelled reservations
        const cancelledReservations = await Reservation.countDocuments({
            restaurant: { $in: restaurantIds },
            status: "Cancelled"
        });

        // Today's reservations
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayReservations = await Reservation.countDocuments({
            restaurant: { $in: restaurantIds },
            reservationDate: {
                $gte: today
            }
        });

        // Peak Booking Time
        const peakTime = await Reservation.aggregate([
            {
                $match: {
                    restaurant: {
                        $in: restaurantIds
                    }
                }
            },
            {
                $group: {
                    _id: "$timeSlot",
                    count: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    count: -1
                }
            },
            {
                $limit: 1
            }
        ]);

        res.status(200).json({
            success: true,
            dashboard: {
                totalRestaurants,
                totalReservations,
                todayReservations,
                bookedReservations,
                cancelledReservations,
                peakBookingTime:
                    peakTime.length > 0
                        ? peakTime[0]._id
                        : "No bookings"
            }
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// ======================
// Customer Dashboard
// ======================
const userDashboard = async (req, res) => {

    try {

        const userId = req.user.id;

        const reservations = await Reservation.find({
            user: userId
        });

        const totalBookings = reservations.length;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcomingReservations = reservations.filter(reservation => {

            const bookingDate = new Date(reservation.reservationDate);

            return (
                bookingDate >= today &&
                reservation.status === "Booked"
            );

        }).length;

        const completedReservations = reservations.filter(reservation => {

            return reservation.status === "Completed";

        }).length;

        const cancelledReservations = reservations.filter(reservation => {

            return reservation.status === "Cancelled";

        }).length;

        res.status(200).json({

            success: true,

            dashboard: {

                totalBookings,

                upcomingReservations,

                completedReservations,

                cancelledReservations

            }

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

module.exports = {
    adminDashboard,
    userDashboard
};