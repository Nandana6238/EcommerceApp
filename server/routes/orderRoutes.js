const express = require("express");

const {
  placeOrder,
  getOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const router = express.Router();

// Place Order
router.post("/", placeOrder);

// Get User Orders
router.get("/:userId", getOrders);

// Get All Orders (Admin)
router.get("/", getAllOrders);

// Update Order Status
router.put("/:id", updateOrderStatus);

module.exports = router;