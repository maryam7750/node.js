const express = require('express');
const app = express();
const port = 3000;
const books = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin"
    },
    {
        id: 2,
        title: "JavaScript Basics",
        author: "John Smith"
    }
];

app.get('/book', (req, res) => {
    res.status(200).json(books)
});

// git single book
app.get('/book/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json(book);
});
 
app.post('/book', (req, res) => {
    const { title, author } = req.body; 
    if (!title || !author) {
        return res.status(400).json({ error: 'Title and author are required' });
    }
    const newBook = {
        id: books.length + 1,
        title,
        author
    };
    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/book/:id', (req, res) => {            

    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);      

    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }       
const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({ error: 'Title and author are required' });
    }
    book.title = title;
    book.author = author;
    res.status(200).json(book);
});
 app.delete('/book/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === bookId);
    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Book not found' });
    }
    books.splice(bookIndex, 1);
    res.status(200).json({ message: 'Book deleted successfully' });
});

// start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});           