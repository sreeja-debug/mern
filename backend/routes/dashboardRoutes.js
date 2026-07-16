const express = require("express");
const router = express.Router();


const {
    adminDashboard,
    userDashboard
}=require("../controllers/dashboardController");


const {
    protect,
    admin
}=require("../middleware/authMiddleware");



router.get(
    "/admin",
    protect,
    admin,
    adminDashboard
);

router.get(
    "/user",
    protect,
    userDashboard
);
module.exports = router;