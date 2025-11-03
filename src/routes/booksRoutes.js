const express = require('express');
const router = express.Router();

const booksController = require('../controllers/booksController');
const validateBook = require("../middleware/bookValidate");
const authenticateToken = require("../middleware/authMiddleware");

// Ketika validateBook akan digunakan sebaiknya jadikan bagian
// verifikasi data pada booksController menjadi komen
// sehingga tidak terjadi 2 kali validasi data.

// GET
router.get('/', authenticateToken,booksController.getAllBooks)
router.get('/:id', booksController.getBookById)

// CREATE
router.post('/', authenticateToken, booksController.createBook)
// router.post('/', validateBook, booksController.createBook)

// UPDATE
router.put('/:id', authenticateToken, booksController.updateBook)
// router.put('/', validateBook, booksController.updateBook)

// DELETE
router.delete('/:id', authenticateToken, booksController.deleteBook)

module.exports = router;