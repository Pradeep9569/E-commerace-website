
const express = require("express");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const {
    createOrder,
    getOrders,
    myOrders,
    updateOrderStatus
} = require("../controller/orderController");

const router = express.Router();

// Create order and get all orders (admin)
router.route("/")
    .post(protect, createOrder)
    .get(protect, admin, getOrders);

// Get logged-in user's orders
router.route("/myorders")
    .get(protect, myOrders);

// Update order status (admin)
router.route("/:id/status")
    .put(protect, admin, updateOrderStatus);

module.exports = router;
