const validateBook = (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Request body is required, please provide title, author, published_by, published_date, price, and stock"
        });
    }

    const { title, author, published_by, published_date, price, stock, description } = req.body;
    if (!title || !author || !published_by || !published_date || !price || !stock) {
        return res.status(400).json({
            message: 'title, author, published_by, published_date, price, and stock are required'
        })
    }
    next();
}

module.exports = validateBook;