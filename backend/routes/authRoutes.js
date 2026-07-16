
const express = require("express");

const {
    register,
    login
} = require("../controllers/authController");

const router = express.Router();
// const authController = require("../controllers/authController");

// console.log("authController =", authController);
router.post("/register", register);

router.post("/login", login);

module.exports = router;