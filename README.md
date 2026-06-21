# 📚 Books API

A simple and clean REST API for managing a book collection,
built with **Node.js** and **Express.js**.

Developed by **Mahdi Keshavarz**

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation

git clone https://github.com/yourusername/books-api.git
cd books-api
npm install
node app.js

Server runs on: http://localhost:3000

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /Books | Get all books |
| GET | /Books/:id | Get a book by ID |
| POST | /Books | Add a new book |
| DELETE | /Books/:id | Delete a book by ID |

---

## 📥 Request Examples

### Add a new book (POST)
{
  "name": "Clean Code",
  "Author": "Robert Martin"
}

### Response
{
  "message": "added",
  "Books": [...]
}

---

## ⚙️ Tech Stack

- Node.js
- Express.js

---

## 📄 License

This project is **open source** and available under
the MIT License.
Feel free to use, modify, and distribute it freely.

---

## 👨‍💻 Author

**Mahdi Keshavarz**
Computer Engineering Student
Islamic Azad University of Qazvin

GitHub: github.com/mahdikeshavarz1383
Email: mahdikeshavarz1383m@gmail.com
