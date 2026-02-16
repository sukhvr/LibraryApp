const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    publisher: {
      type: String,
    //  required: true,
      trim: true,
    },

    publishYear: {
      type: Number,
     // required: true,
    },

    edition: {
      type: String,
      //required: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    isbn: {
      type: String,
      unique: true,
     // required: true,
    },

    totalCopies: {
      type: Number,
      //required: true,
      default: 1,
    },

    availableCopies: {
      type: Number,
    //  required: true,
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model("Book", bookSchema);
