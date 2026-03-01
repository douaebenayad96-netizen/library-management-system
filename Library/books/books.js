// Load express
const express = require("express");
const app = express();
const cors = require('cors');  // ← AJOUTER

// Load book model 
require('./Book');

// Load mongoose
const mongoose = require("mongoose");

// Load body-parser
const bodyParser = require('body-parser');

app.use(cors());  // ← AJOUTER
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect - SANS options obsolètes
const uri = 'mongodb+srv://douaebenayad96_db_user:sn9ipJZpPwrebhYj@cluster0.xehkekr.mongodb.net/library';

mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB (Books) !!!'))
  .catch(err => console.error('❌ Could not connect to MongoDB', err));

// Route 1: Home
app.get('/', (req, res) => {
    res.send("Welcome to books service !!!");
});

// Route 2: Insert new book
const Book = mongoose.model('Book');

app.post("/book", (req, res) => {
    var newBook = {
        title: req.body.title,
        author: req.body.author,
        publisher: req.body.publisher,
        numberPages: req.body.numberPages
    };

    let book = new Book(newBook);

    book.save()
        .then(() => {
            console.log("✅ New book created!");
            res.json({ message: "a new book added !!!" });
        })
        .catch((err) => {
            console.error("❌ Error:", err);
            res.status(500).json({ error: err.message });
        });
});

// Route 3: List of books
app.get('/books', (req, res) => {
    Book.find()
        .then((books) => {
            res.json({ books: books });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Route 4: Get book by ID
app.get('/books/:id', (req, res) => {
    Book.findById(req.params.id)
        .then((book) => {
            if (book) {
                res.json({ book: book });
            } else {
                res.status(404).json({ error: "Book not found" });
            }
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Route 5: Delete book
app.delete('/books/:id', (req, res) => {
    Book.findByIdAndDelete(req.params.id)
        .then(() => {
            res.json({ msg: "book deleted" });
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

// Start server
const PORT = 4545;
app.listen(PORT, () => {
    console.log(`🚀 Books service running on port ${PORT}`);
});