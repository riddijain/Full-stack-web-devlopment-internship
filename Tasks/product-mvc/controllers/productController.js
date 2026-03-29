const products = require("../models/productModel");

exports.getAllProducts = (req, res) => {
  res.json(products);
};

exports.getProductById = (req, res, next) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return next(new Error("Product not found"));
  }

  res.json(product);
};

exports.addProduct = (req, res) => {
  const { id, name, price, category } = req.body;

  const newProduct = { id, name, price, category };
  products.push(newProduct);

  res.json(newProduct);
};