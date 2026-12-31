const { Router } = require("express");
const { createBook, getAllBooks } = require("../controllers/book.controller");

const BOOK_ROUTER = Router();

BOOK_ROUTER.post("/api/books", createBook)
BOOK_ROUTER.get("/api/books", getAllBooks)

module.exports = BOOK_ROUTER;