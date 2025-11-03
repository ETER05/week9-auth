require('dotenv').config();

const express = require('express');
const app = express();
const PORT = process.env.PORT || 4000;
const bookRoutes = require('./routes/booksRoutes');
const authRoutes = require('./routes/authRoutes');
const log = require('./middleware/log');
const {notFoundHandler, errorHandler} = require('./middleware/errorHandler');

app.use(express.json()); // middleware
app.use(log);

//endpoint auth
app.use('/auth', authRoutes);

// endpoint books
app.use('/books', bookRoutes);

// endpoint roots
app.get('/', (req, res) => {
    res.send('Ini root');
});

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`App port http://localhost:${PORT}`);
});