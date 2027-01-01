import Product from "../models/product.js";

export function addProduct(req, res) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      message: "A product JSON object is required",
    });
  }

  const product = new Product({
    name: req.body.name,
    brand: req.body.brand,
    category: req.body.category,
    price: req.body.price,
    description: req.body.description,
    images: req.body.images,
    flavour: req.body.flavour,
    spiceLevel: req.body.spiceLevel,
    ingredients: req.body.ingredients,
    cookingTimeSeconds: req.body.cookingTimeSeconds,
    waterAmountMl: req.body.waterAmountMl,
    cookingInstructions: req.body.cookingInstructions,
    isAvailable: req.body.isAvailable,
    isFeatured: req.body.isFeatured,
  });
  product
    .save()
    .then((savedProduct) => {
      res.status(201).json({
        message: "Product added successfully",
        product: savedProduct,
      });
    })
    .catch((error) => {
      if (error.name === "ValidationError") {
        return res.status(400).json({
          message: "Invalid product details",
          error: error.message, //for testing purposes, remove this in production
        });
      }

      res.status(500).json({
        message: "Failed to add product",
      });
    });
}

export function getProducts(req, res) {
  Product.find()
    .then((products) => {
      res.status(200).json(products);
    })
    .catch((error) => {
      res.status(500).json({
        message: "Failed to retrieve products",
      });
    });
}
