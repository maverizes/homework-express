const express = require("express");
const app = express();

const usersRouter = require("./routes/users.route");
const productsRouter = require("./routes/products.route");
const errorHandler = require("./middlewares/error.middleware");

app.use(express.json());

app.use("/users", usersRouter);
app.use("/products", productsRouter);

app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
