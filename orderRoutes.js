const express = require("express");
const { body } = require("express-validator");
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post(
  "/",
  protect,
  [
    body("orderItems").isArray({ min: 1 }).withMessage("At least one order item is required"),
    body("shippingAddress.fullName").notEmpty().withMessage("Full name is required"),
    body("shippingAddress.phone").notEmpty().withMessage("Phone is required"),
    body("shippingAddress.city").notEmpty().withMessage("City is required"),
    body("shippingAddress.state").notEmpty().withMessage("State is required"),
    body("shippingAddress.postalCode").notEmpty().withMessage("Postal code is required"),
    body("shippingAddress.addressLine").notEmpty().withMessage("Address is required")
  ],
  validateRequest,
  createOrder
);

router.get("/my-orders", protect, getMyOrders);
router.get("/", protect, adminOnly, getAllOrders);
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;
