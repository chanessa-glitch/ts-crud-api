import express from "express";
import authMiddleware from "../middleware/auth.middleware";
import {
  getCart,
  addItemToCart,
  updateCartItem,
  removeCartItem,
  clearCart
} from "../controllers/cart.controller";

const router = express.Router();

router.use(authMiddleware); // protect all cart routes

router.get("/", getCart);
router.post("/items", addItemToCart);
router.put("/items/:id", updateCartItem);
router.delete("/items/:id", removeCartItem);
router.delete("/", clearCart);

export default router;
