const mongoose = require("mongoose");

const BOOK_SCHEMA = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    sales: {
      type: Number,
      default: 0,
      min: 0,
    },

    releaseDate: {
      type: String,
      required: true,
    },

    comingSoon: {
      type: Boolean,
      default: false,
    },

    description: {
      type: String,
      required: true,
    },

    tags: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],

    forYou: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const BOOK_MODEL = mongoose.model("Book", BOOK_SCHEMA);

module.exports = BOOK_MODEL;
