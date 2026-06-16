const express = require("express");
const router = express.Router();
const authController = require("../controllers/authControllers");

router.get("/", (req, res) => {
  res.send("Welcome to the blog!");
});

module.exports = router;
