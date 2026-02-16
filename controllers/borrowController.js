const Borrow = require("../models/borrow.model");
const Book = require("../models/book.model");


// ✅ Issue Book API
const issueBook = async (req, res) => {
  try {
    const { bookId, userId } = req.body;

    // 1️⃣ Find Book
    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: "Book Not Found ❌" });
    }

    // 2️⃣ Check Availability
    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: "No Copies Available ❌" });
    }

    // 3️⃣ Create Borrow Record
    const borrow = await Borrow.create({
      user: userId,
      book: bookId,
    });

    // 4️⃣ Reduce Available Copies
    book.availableCopies -= 1;
    await book.save();

    res.status(201).json({
      message: "Book Issued Successfully ✅",
      borrow,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Issuing Book",
      error: error.message,
    });
  }
};


// ✅ Return Book API
const returnBook = async (req, res) => {
  try {
    const { borrowId } = req.body;

    // 1️⃣ Find Borrow Record
    const borrow = await Borrow.findById(borrowId);

    if (!borrow) {
      return res.status(404).json({ message: "Borrow Record Not Found ❌" });
    }

    if (borrow.status === "returned") {
      return res.status(400).json({ message: "Book Already Returned ⚠️" });
    }

    // 2️⃣ Update Borrow Status
    borrow.status = "returned";
    borrow.returnDate = new Date();
    await borrow.save();

    // 3️⃣ Increase Available Copies
    const book = await Book.findById(borrow.book);
    book.availableCopies += 1;
    await book.save();

    res.status(200).json({
      message: "Book Returned Successfully ✅",
      borrow,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Returning Book",
      error: error.message,
    });
  }
};

module.exports = { issueBook, returnBook };
