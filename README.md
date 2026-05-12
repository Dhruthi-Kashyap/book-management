Book Management REST API (Node.js + Express)

A simple REST API built with Node.js and Express.js to manage a book inventory without using any database. 
All data is stored in a local books.json file using the fs module.

Features
Add a new book
Get all books
Get book by ID
Delete book by ID
File-based storage (books.json)
Middleware for logging and request enhancement
Input validation for required fields 

Tech Stack
Node.js
Express.js
File System (fs module)
Postman (for testing APIs)

Data Storage
Books are stored in books.json as an array

Each book contains:
id
title
description
author
createdAt
 
API Flow
Request → Middleware → Validation → Route Handler → File Operations → Response

 API Endpoints
GET /books → Get all books
GET /books/:id → Get book by ID
POST /books → Add a new book
DELETE /books/:id → Delete book by ID 

Testing
Use Postman to send requests to http://localhost:5000
