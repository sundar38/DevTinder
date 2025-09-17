/** @format */

const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/product", (req, res) => {
  console.log("Product route accessed");
  res.send("Product route");
});
app.get("/about", (req, res) => {
  console.log("About route accessed");
  res.send("About route");
});

const PORT = process.env.PORT || 6543;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
