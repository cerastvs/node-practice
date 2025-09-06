const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("contact-me", (req, res) => {
  res.render("contact-me");
});

app.get("/:user/:id", (req, res) => {
  res.send(req.params);
});

app.get("/:from-:to", (req, res) => {
  res.send(req.params);
});

app.use((req, res) => {
  res.render("404");
});

app.listen(3000);
