const booksModel = require('../models/booksModel');

const getAllBooks = async (req, res) => {
    try {
        const books = await booksModel.getAllBooks();
        res.json({
            success: true,
            data: books
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error getting books',
            error: error.message
        });
    }
};

const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const books = await booksModel.getBookById(id);

        if (!books) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        res.json({
            success: true,
            data: books
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error getting books',
            error: error.message
        });
    }
};

const createBook = async (req, res) => {
    try {
        const { title, author, published_by, published_date, price, stock, description } = req.body;
        const books = await booksModel.getBookById();

        if (!title || !author || !published_by || !published_date || !price || !stock) {
            return res.status(400).json({
                success: false,
                message: 'title, author, published_by, published_date, price, and stock are required'
            })
        }

        const bookId = await booksModel.createBook({
            title, author, published_by, published_date, price, stock, description
        });

        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: { title, author, published_by, published_date, price, stock, description }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating books',
            error: error.message
        });
    }
};

const updateBook = async (req, res) => {
    try {
        const { title, author, published_by, published_date, price, stock, description } = req.body;
        const { id } = req.params;

        if (!title || !author || !published_by || !published_date || !price || !stock){
            return res.status(400).json({
                success: false,
                message: 'title, author, published_by, published_date, price, stock are required' 
            })
        };

        const affectedRows = await booksModel.updateBook(
            id, {title, author, published_by, published_date, price, stock, description} 
        );

        if (affectedRows === 0){
            res.status(404).json({
                success: false,
                message: 'Book not found'
            })
        }

        res.status(201).json({
            success: true,
            message: 'Book updating successfuly',
            data: { title, author, published_by, published_date, price, stock, description }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating books',
            error: error.message
        });
    }
};

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await booksModel.deleteBook(id);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            })
        }

        res.json({
            success: true,
            message: 'Book deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting books',
            error: error.message
        });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};