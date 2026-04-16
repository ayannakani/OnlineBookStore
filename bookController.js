const Book = require("../models/Book");
const asyncHandler = require("../middleware/asyncHandler");

const getBooks = asyncHandler(async (req, res) => {
  const { search = "", category = "" } = req.query;
  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { author: { $regex: search, $options: "i" } }
    ];
  }

  if (category) {
    query.category = category;
  }

  const books = await Book.find(query).sort({ createdAt: -1 });
  const categories = await Book.distinct("category");

  return res.json({ books, categories });
});

const getFeaturedBooks = asyncHandler(async (req, res) => {
  const books = await Book.find({ featured: true }).limit(4);
  return res.json(books);
});

const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.json(book);
});

const createBook = asyncHandler(async (req, res) => {
  const book = await Book.create(req.body);
  return res.status(201).json(book);
});

const updateBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  Object.assign(book, req.body);
  const updatedBook = await book.save();
  return res.json(updatedBook);
});

const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  await book.deleteOne();
  return res.json({ message: "Book deleted successfully" });
});

module.exports = {
  getBooks,
  getFeaturedBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
