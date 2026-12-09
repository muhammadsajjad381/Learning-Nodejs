const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const favouriteHomeIds = [];

app.post("/favourites", (req, res) => {
  const homeId = req.body.homeId;
  if (homeId && !favouriteHomeIds.includes(homeId)) {
    favouriteHomeIds.push(homeId);
  }
  res.redirect("/favourites");
});
app.get("/test-fav", (req, res) => {
  // Send a simple form with hidden/text input named "homeId"
  res.send(`
    <h2>Add Home to Favourites</h2>
    <form action="/favourites" method="POST">
      <input type="text" name="homeId" placeholder="Enter Home ID (e.g. 101)" required />
      <button type="submit">Add to Favourites</button>
    </form>
  `);
});

app.get("/favourites", (req, res) => {
  const items = favouriteHomeIds
    .map((id) => `<li>Home ID: ${id}</li>`)
    .join("");

  res.send(
    `<h1>My Favourites</h1><ul>${items || "<li>No favourites yet</li>"}</ul>`,
  );
});

app.listen(3000, () => {
  // Log server start message
  console.log("Server running on http://localhost:3000");
});
