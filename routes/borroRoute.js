const express = require("express");
const router = express.Router();

const { issueBook, returnBook } = require("../controllers/borrowController");

const { protect, librarianOnly } = require("../middleware/authmiddleware");


// ✅ Issue Book (Only Librarian)
router.post("/issue", protect, librarianOnly, issueBook);


// ✅ Return Book (Only Librarian)
router.post("/return", protect, librarianOnly, returnBook);

module.exports = router;
