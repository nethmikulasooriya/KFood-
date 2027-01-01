import express from "express";
import Product from "../models/product.js";
import { addProduct, getProducts } from "../controllers/productController.js";

const productRouter = express.Router(); //creating a router object from express

productRouter.post("/", addProduct); //call the addProduct function when a POST request is made to the root path of the productRouter
productRouter.get("/", getProducts);

export default productRouter;
