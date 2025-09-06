const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("users");
});

router.get("/new", (req, res) => {
  res.send("new users");
});

router.post("/", (req, res) => {
  res.send("create user");
});

router.get("/:id", (req, res) => {
  res.send(`get user id ${req.params.id}`);
});

module.exports = router;
