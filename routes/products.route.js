const express = require("express");
const router = express.Router();

let products = require("../data/products.data");

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product topilmadi" });
  }

  res.json(product);
});

router.post("/", (req, res) => {
  const { title, price } = req.body;

  if (!title || !price) {
    return res.status(400).json({ message: "title va price majburiy" });
  }

  if (typeof price !== "number" || price <= 0) {
    return res.status(400).json({ message: "price noto‘g‘ri" });
  }

  const newProduct = {
    id: products.length + 1,
    title,
    price,
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, price } = req.body;

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product topilmadi" });
  }

  if (title) product.title = title;

  if (price) {
    if (typeof price !== "number" || price <= 0) {
      return res.status(400).json({ message: "price noto‘g‘ri" });
    }
    product.price = price;
  }

  res.json(product);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter((p) => p.id !== id);
  res.json({ message: "Product o‘chirildi" });
});

router.get("/error/test", (req, res, next) => {
  next(new Error("Products route xatosi"));
});

module.exports = router;
