import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  description?: string;
  categoryId: mongoose.Schema.Types.ObjectId;
  inStock: boolean;
  quantity: number;
}

const productSchema: Schema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  inStock: { type: Boolean, default: true },
  quantity: { type: Number, default: 0 }
});

export default mongoose.model<IProduct>("Product", productSchema);
