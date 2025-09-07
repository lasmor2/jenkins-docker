const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World from Docker, kubenetes and jenkins + Node!");
});
app.get("/will", (req, res) => {
  res.send("Hello will World from Docker, kubenetes and jenkins + Node!");
});
app.get("/get", (req, res) => {
  res.send("Hello get World from Docker, kubenetes and jenkins + Node!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
