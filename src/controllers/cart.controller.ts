import { Request, Response } from "express";
import Cart from "../models/cart.model";
import Product from "../models/product.model";

// Get logged-in user's cart
export const getCart = async (req: Request, res: Response) => {
  const userId = req.user!.userId;

  const cart = await Cart.findOne({ userId }).populate("items.productId");
  if (!cart) return res.json({ userId, items: [] });

  res.json(cart);
};

// Add item
export const addItemToCart = async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = await Cart.create({
      userId,
      items: [{ productId, quantity }]
    });
  } else {
    const index = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (index > -1) {
      cart.items[index].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    await cart.save();
  }

  res.status(201).json(cart);
};

// Update item quantity
export const updateCartItem = async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { id } = req.params;
  const { quantity } = req.body;

  const cart = await Cart.findOne({ userId });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const item = cart.items.find(item => item._id?.toString() === id);
  if (!item) return res.status(404).json({ message: "Item not found" });

  item.quantity = quantity;
  await cart.save();

  res.json(cart);
};

// Remove item
export const removeCartItem = async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { id } = req.params;

  const cart = await Cart.findOne({ userId });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(item => item._id?.toString() !== id);
  await cart.save();

  res.json(cart);
};

// Clear cart
export const clearCart = async (req: Request, res: Response) => {
  const userId = req.user!.userId;

  const cart = await Cart.findOne({ userId });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = [];
  await cart.save();

  res.json({ message: "Cart cleared" });
};
