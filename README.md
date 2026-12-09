# 🚀 Learning Node.js & Express.js (2026)

Welcome to my Backend Learning journey! As a Frontend Developer stepping into the world of Full-Stack development, this repository serves as my hands-on guide to mastering Node.js, Express.js, and server-side logic.

The goal is to understand what happens "behind the scenes"—how APIs process requests, how data filtering works, and how backend logic serves the frontend.

---

## 📂 Featured Module: Dynamic Routing & Data Filtering

In this section, I implemented a mini-API to understand how servers handle dynamic parameters and filter structural data.

### 🧠 Core Concepts Mastered

#### 1. Route Parameters (`/:id`)
Instead of hardcoding separate endpoints for every resource, I used dynamic placeholders prefixed with a colon (`:`). Express extracts these values automatically and injects them into the **`req.params`** object.
* **Static URL:** `/users/profile`
* **Dynamic URL:** `/users/:id` (e.g., `/users/1`, `/users/2`)

#### 2. JavaScript `.find()` for API Responses
To mimic a database lookup, I used the array `.find()` method to scan our mock data.
* It iterates through the array, running an arrow function condition: `u => u.id === userId`.
* As soon as it finds the first matching object, it returns it instantly, making data retrieval efficient.

---

## 💻 Implementation & Code Structure

Here is the clean, modular Express server setup combining dynamic routing with data filtering:

```javascript
const express = require('express');
const app = express();
const PORT = 3000;

// Mock Database Array
const users = [
  { "name": "yaho baba", "id": 1 },
  { "name": "yaho baba", "id": 2 },
  { "name": "yaho baba", "id": 3 }
];

// Dynamic GET Endpoint
app.get('/users/:id', (req, res) => {
  // Parsing the parameter string into an Integer for accurate matching
  const userId = parseInt(req.params.id); 
  
  // Filtering data using the .find() method
  const user = users.find(u => u.id === userId);

  // Error handling: Sending appropriate HTTP Status Codes
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "User not found!" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
