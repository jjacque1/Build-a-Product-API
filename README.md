## Title 
Build a Product Backend API

## Description
This project is a RESTful backend API built with **Node.js**, **Express**, and **MongoDB (Mongoose)**.  

The API manages a product catalog for a fictional e-commerce platform and supports full CRUD functionality along with advanced querying.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Postman (for testing)

---

## Project Structure

Build-a-Product-Backend-API/
│
├── server.js
├── package.json
├── .env
├── .gitignore
│
├── config/
│ └── connection.js
│
├── models/
│ └── Products.js
│
└── routes/
└── productRoutes.js

## How to Run the Server

1. Install dependencies:
    - npm install express mongoose dotenv

2. Start the server

    - node server.js

3. Server will run at: 

    - http://localhost:3000

4. Create a Product: 

    - POST /api/productss

    {
  "name": "Example JavaScript Book",
  "description": "Learn JavaScript",
  "price": 19.99,
  "category": "Books",
  "tags": ["coding", "javascript"],
  "inStock": true
}

5. Get All Products (Advanced Querying)

    - GET /api/products 

    # Optional Query Parameters:

    category – filter by category
    
    minPrice – minimum price
    
    maxPrice – maximum price
    
    sortBy – price_asc or price_desc
    
    page – page number
    
    limit – number of results per page

    # Exampple: 

    /api/products?category=Books&minPrice=10&sortBy=price_asc&page=1&limit=5

6. Get Product by ID

    - GET /api/products/:id 


7. Update a Product

    - PUT /api/products/:id
    - example: {
  "price": 24.99,
  "inStock": false
}

8. Delete a Product

    - DELETE /api/products/:id


## Testing

All routes were tested using Postman Desktop App, including:

- CRUD operations

- Advanced querying (filtering, sorting, pagination)

## Features Implemented

- Full CRUD API

- MongoDB data persistence

- Mongoose schema validation

- Advanced querying with:

    - category filtering

    - price range filtering

    - sorting

    - pagination

- Clean project structure

## Author 

Jackson Jacque