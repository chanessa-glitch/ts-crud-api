import mongoose, { Schema, Document } from "mongoose";

export interface ICartItem {
  _id?: mongoose.Types.ObjectId;
  productId: mongoose.Schema.Types.ObjectId;
  quantity: number;
}

export interface ICart extends Document {
  userId: string;
  items: ICartItem[];
}

const cartItemSchema: Schema = new Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, required: true, min: 1 }
});

const cartSchema: Schema = new Schema({
  userId: { type: String, required: true, unique: true },
  items: [cartItemSchema]
});

export default mongoose.model<ICart>("Cart", cartSchema);
