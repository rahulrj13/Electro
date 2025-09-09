const express = require("express");
const router = express.Router();

const electronicProducts = require("../data/electronicItems");


router.get("/products/items", (req, res) => {
  res.json(electronicProducts);
});

module.exports = router;
