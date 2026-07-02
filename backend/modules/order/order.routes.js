const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  payOrder,
  deliverOrder,
} = require("./order.controller");

const { protect } = require("../../middleware/authMiddleware");
const { admin } = require("../../middleware/adminMiddleware");


router.post("/", protect, createOrder);
router.get("/myorders", protect, getMyOrders);
router.put("/:id/pay", protect, payOrder);


router.get("/", protect, admin, getAllOrders);
router.put("/:id/deliver", protect, admin, deliverOrder);

module.exports = router;