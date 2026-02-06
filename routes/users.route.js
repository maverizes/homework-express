const express = require("express");
const router = express.Router();

let users = require("../data/users.data");

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User topilmadi" });
  }

  res.json(user);
});

router.post("/", (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "name va age majburiy" });
  }

  if (typeof age !== "number" || age < 1) {
    return res.status(400).json({ message: "age noto‘g‘ri" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    age,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, age } = req.body;

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User topilmadi" });
  }

  if (name) user.name = name;

  if (age) {
    if (typeof age !== "number" || age < 1) {
      return res.status(400).json({ message: "age noto‘g‘ri" });
    }
    user.age = age;
  }

  res.json(user);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  users = users.filter((u) => u.id !== id);
  res.json({ message: "User o‘chirildi" });
});

router.get("/error/test", (req, res, next) => {
  next(new Error("Users route xatosi"));
});

module.exports = router;
