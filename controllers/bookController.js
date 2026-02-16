const Book = require("../models/book.model");


// ✅ Add New Book
const addBook = async (req, res) => {
  try {
    req.body.availableCopies = req.body.totalCopies;

    const newBook = await Book.create(req.body);

    res.status(201).json({
      message: "Book Added Successfully",
      book: newBook,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Adding Book",
      error: error.message,
    });
  }
};


// ✅ Get All Books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({
      message: "Error Fetching Books",
      error: error.message,
    });
  }
};


// ✅ Get Single Book by ID
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book Not Found" });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({
      message: "Error Fetching Book",
      error: error.message,
    });
  }
};


// ✅ Update Book
const updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Book Updated Successfully",
      book: updatedBook,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Book",
      error: error.message,
    });
  }
};


// ✅ Delete Book
const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Book Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Deleting Book",
      error: error.message,
    });
  }
};

module.exports = {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
};
