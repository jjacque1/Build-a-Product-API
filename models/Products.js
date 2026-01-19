const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },

  description: {
    type: String,
    required: [true, "Description is required"],
  },

  price: {
    type: Number,
    required: true,
    min: [0.01, "Price must be greater than 0."],
  },

  category: {
    type: String,
    required: [true, "Category is required"],
  },

  inStock: {
    type: Boolean,
    default: true,
  },

  tags: {
    type: [String],
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

//Compile this schema into a model named Product
const Product = mongoose.model("Product", productSchema);

//Export the "Product" model
module.exports = Product;
