import mongoose, { Schema } from "mongoose";

export interface ICart {
  _id: string;
  serviceId: string;
  title: string;
}

const cartSchema = new Schema<ICart>({
  serviceId: {
    type: String,
    required: [true, "serviceId is required"],
  },
  title: {
    type: String,
    required: [true, "title is required"],
  },
});

const Cart =
  mongoose.models.Cart || mongoose.model<ICart>("Cart", cartSchema);

export default Cart;
