
const Notification = require("../models/Notification");

// Get Logged-in User Notifications
const getNotifications = async (req, res) => {
    try {

        const notifications = await Notification.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            notifications
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// Mark Notification as Read
const markAsRead = async (req, res) => {
    try {

        const notification = await Notification.findById(req.params.id);

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        // User can update only their own notification
        if (notification.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Unauthorized"
            });
        }

        notification.isRead = true;

        await notification.save();

        res.status(200).json({
            success: true,
            message: "Notification marked as read",
            notification
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    getNotifications,
    markAsRead
};