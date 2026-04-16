const Book = require("../models/Book");
const Order = require("../models/Order");
const asyncHandler = require("../middleware/asyncHandler");

const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: "Order items are required" });
  }

  let totalAmount = 0;
  const normalizedItems = [];

  for (const item of orderItems) {
    const book = await Book.findById(item.book);

    if (!book) {
      return res.status(404).json({ message: `Book not found for item ${item.book}` });
    }

    if (book.stock < item.quantity) {
      return res
        .status(400)
        .json({ message: `Insufficient stock for ${book.title}` });
    }

    book.stock -= item.quantity;
    await book.save();

    normalizedItems.push({
      book: book._id,
      title: book.title,
      image: book.image,
      quantity: item.quantity,
      price: book.price
    });

    totalAmount += book.price * item.quantity;
  }

  const order = await Order.create({
    user: req.user._id,
    orderItems: normalizedItems,
    shippingAddress,
    totalAmount
  });

  return res.status(201).json(order);
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  return res.json(orders);
});

const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate("user", "name email")
    .sort({ createdAt: -1 });
  return res.json(orders);
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = req.body.status || order.status;
  const updatedOrder = await order.save();
  return res.json(updatedOrder);
});

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };
