import { Request, Response } from "express";
import Product from "../models/product.model";

// Get all products
export const getProducts = async (req: Request, res: Response) => {
  const products = await Product.find();
  res.json(products);
};

// Get single product
export const getProduct = async (req: Request, res: Response) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

// Create product
export const createProduct = async (req: Request, res: Response) => {
  const { name, price, description, categoryId, inStock, quantity } = req.body;
  const product = await Product.create({
    name,
    price,
    description,
    categoryId,
    inStock,
    quantity
  });
  res.status(201).json(product);
};

// Update product
export const updateProduct = async (req: Request, res: Response) => {
  const { name, price, description, categoryId, inStock, quantity } = req.body;
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { name, price, description, categoryId, inStock, quantity },
    { new: true }
  );
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

// Delete product
export const deleteProduct = async (req: Request, res: Response) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product deleted" });
};
