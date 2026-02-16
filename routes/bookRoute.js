const express = require("express");
const router = express.Router();

const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// Middleware
const { protect, librarianOnly } = require("../middleware/authmiddleware");

// ✅ Public Routes
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// ✅ Librarian Protected Routes
router.post("/add", protect, librarianOnly, addBook);

router.put("/update/:id", protect, librarianOnly, updateBook);

router.delete("/delete/:id", protect, librarianOnly, deleteBook);

module.exports = router;
