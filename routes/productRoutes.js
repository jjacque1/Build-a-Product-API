const express = require("express");

const router = express.Router();

const Product = require("../models/Products");

//POST /api/Products
//Create a new Product

router.post("/", async (req, res) => {
  try {
    const createdProduct = await Product.create(req.body);
    return res.status(201).json(createdProduct);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

// GET /api/Products
// Read all Products with Advanced Querying

router.get("/", async (req, res) => {
  try {
    const { category, minPrice, maxPrice, sortBy, page, limit } = req.query;

    // Build filter object dynamically

    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Build sort object dynamically

    let sort = {};

    if (sortBy === "price_asc") {
      sort.price = 1;
    } else if (sortBy === "price_desc") {
      sort.price = -1;
    }

    // Pagination

    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    //Query database
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limitNumber);

    
    return res.status(200).json(products);

  } catch (error) {
    
    return res.status(500).json({ error: error.message });
  }
});


//GET /api/Products/:id
//Get one Product by ID

router.get("/:id", async (req, res) => {
  try {
    const foundProduct = await Product.findById(req.params.id);

    if (!foundProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(foundProduct);
  } catch (error) {
    return res.status(400).json({ error: "Invalid Product ID" });
  }
});

//PUT /api/products/:id
//Update a Product by ID

router.put("/:id", async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // return the updated document (apperantly by default, Mongoose returns the OLD Document, NOT the updated one, so new: true; makes mongoose return the updated document which is what we want in an API)
      },
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(updatedProduct);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

//DELETE /api/products/:id
//Delete a Product by ID

router.delete("/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json({
      message: "Product deleted successfully",
      deletedProduct,
    });
  } catch (error) {
    return res.status(400).json({ error: "Invalid Product ID" });
  }
});

module.exports = router;
