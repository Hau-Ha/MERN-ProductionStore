import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import productRoutes from "./product.routes.js";
dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json()); // add middleware to parse JSON request bodies

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  connectDB();
  console.log("Server is running on http://localhost:" + PORT);
});
