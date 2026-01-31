import mongoose, { Schema } from "mongoose";

export interface IService extends Document {
  _id: string;
  title: string;
  image: string;
  desc: string;
  price: number;
  createdAt: Date;
}

const serviceSchema = new Schema<IService>({
  title: {
    type: String,
    required: [true, "title is required"],
  },
  image: {
    type: String,
    required: [true, "image is required"],
  },
  desc: {
    type: String,
    required: [true, "desc is required"],
  },
  price: {
    type: Number,
    required: [true, "price is required"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Service =
  mongoose.models.Service || mongoose.model<IService>("Service", serviceSchema);

export default Service;
