const db = require('../config/db')

const getAllBooks = async () => {
    try {
        const [rows] = await db.query('SELECT * FROM books');
        return rows;
    } catch (error) {
        console.error('Error in getAllBooks model:', error.message);
        throw new Error(`Database query failed: ${error.message}`);
    }
};

const getBookById = async (id) => {
    try {
        const [rows] = await db.query('SELECT * FROM books WHERE id = ?', [id]);
        return rows[0];
    } catch (error) {
        console.error('Error in getBookById model:', error.message);
        throw new Error(`Database query failed: ${error.message}`);
    }
};

const createBook = async (bookData) => {
    try {
        const { title, author, published_by, published_date, price, stock, description } = bookData;
        const [result] = await db.query(
            'INSERT INTO books (title, author, published_by, published_date, price, stock, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [title, author, published_by, published_date, price, stock, description]
        );
        return result.insertId
    } catch (error) {
        console.error('Error in createBook model:', error.message);
        throw new Error(`Database query failed: ${error.message}`);
    }
};

// Dari mysql2 ada fieldCount, affectedRows, changedRows, dan warningRows
const updateBook = async (id, bookData) => {
    try  {
        const { title, author, published_by, published_date, price, stock, description } = bookData;
        const [result] = await db.query(
            'UPDATE books SET title = ?, author = ?, published_by = ?, published_date = ?, price = ?, stock = ?, description = ? WHERE id = ?',
            [title, author, published_by, published_date, price, stock, description, id]
        );
        return result.affectedRows
    } catch (error) {
        console.error('Error in updateBook model:', error.message);
        throw new Error(`Database query failed: ${error.message}`);
    }
};


const deleteBook = async (id) => {
    try {
        const [result] = await db.query('DELETE FROM books WHERE id = ?', [id]);
        return result.affectedRows;
    } catch (error) {
        console.error('Error in deleteBook model:', error.message);
        throw new Error(`Database query failed: ${error.message}`);
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
}