const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { names: "lieu rik" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT);
