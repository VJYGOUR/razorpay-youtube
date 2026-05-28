import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    products: Array,
    amount: Number,

    razorpay_order_id: String,
    razorpay_payment_id: String,

    paymentStatus: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
