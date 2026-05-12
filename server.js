const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 5000;

// BUILT-IN MIDDLEWARE
app.use(express.json());

// APPLICATION LEVEL MIDDLEWARE
app.use((req, res, next) => {
  console.log("Application Level Middleware Executed");
  req.createdAt = new Date();
  next();
});

// ROUTER LEVEL MIDDLEWARE
const postMiddleware = (req, res, next) => {
  console.log("Router Level Middleware Executed");
  if (req.method === "POST") {
    req.body.createdAt = req.createdAt;
  }
  next();
};

// APPLY ROUTER MIDDLEWARE
app.use(postMiddleware);

// FUNCTION TO READ DATA
const readBooks = () => {
  const data = fs.readFileSync("./books.json", "utf-8");
  return JSON.parse(data);
};

// FUNCTION TO WRITE DATA
const writeBooks = (data) => {
  fs.writeFileSync(
    "./books.json",
    JSON.stringify(data, null, 2)
  );
};

// GET ALL BOOKS
app.get("/books", (req, res) => {
  const books = readBooks();
  res.status(200).json({
    message: "All Books Fetched Successfully",
    data: books
  });
});

// GET BOOK BY ID
app.get("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (!id) {
    return res.status(400).json({
      message: "ID is required"
    });
  }
  const books = readBooks();
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({
      message: "No such ID exists"
    });
  }
  res.status(200).json({
    message: "Book Found",
    data: book
  });
});

// ADD BOOK
app.post("/books", (req, res) => {
  const { title, description, author } = req.body;

  // VALIDATION
  if (!title || !description || !author) {
    return res.status(400).json({
      message:
        "title, description and author are required"
    });
  }

  const books = readBooks();
  const newBook = {
    id:
      books.length > 0 ? books[books.length - 1].id + 1 : 1,
    title,
    description,
    author,
    createdAt: req.body.createdAt
  };
  books.push(newBook);
  writeBooks(books);
  res.status(201).json({
    message: "Book Added Successfully",
    data: newBook
  });
});

// DELETE BOOK
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (!id) {
    return res.status(400).json({
      message: "ID is required"
    });
  }
  const books = readBooks();

  const bookExists = books.find((b) => b.id === id);
  if (!bookExists) {
    return res.status(404).json({
      message: "No such ID exists"
    });
  }
  
  const filteredBooks = books.filter(
    (b) => b.id !== id
  )
  writeBooks(filteredBooks);
  res.status(200).json({
    message: "Book Deleted Successfully"
  });
});

// SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});