const express = require("express");
const { body } = require("express-validator");
const {
  getBooks,
  getFeaturedBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require("../controllers/bookController");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

const bookValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("author").trim().notEmpty().withMessage("Author is required"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a valid positive number"),
  body("stock").isInt({ min: 0 }).withMessage("Stock must be a non-negative integer")
];

router.get("/", getBooks);
router.get("/featured", getFeaturedBooks);
router.get("/:id", getBookById);
router.post("/", protect, adminOnly, bookValidation, validateRequest, createBook);
router.put("/:id", protect, adminOnly, bookValidation, validateRequest, updateBook);
router.delete("/:id", protect, adminOnly, deleteBook);

module.exports = router;
