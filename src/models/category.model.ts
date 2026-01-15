import mongoose, { Schema, Document } from "mongoose";

export interface ICategory extends Document {
  name: string;
  description?: string;
}

const categorySchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String }
});

export default mongoose.model<ICategory>("Category", categorySchema);
