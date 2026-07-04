const express = require("express");

const {
  addToCart,
  getCart,
  updateCart,
  removeFromCart,
} = require("../controllers/cartController");

const router = express.Router();

router.post("/", addToCart);

router.get("/test", (req, res) => {
  res.send("Cart route works!");
});


router.get("/:userId", getCart);

router.put("/:id", updateCart);

router.delete("/:id", removeFromCart);

module.exports = router;