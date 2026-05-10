const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    orderId: { type: String, required: true, unique: true },
    products: [
      {
        productId: { type: String },
        price: { type: Number },

        quantity: {
          type: Number,
          default: 1,
        },

        size: {
          type: String,
        },
      },
    ],
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    userPhone: { type: String, required: true },
    userCity: { type: String, required: true },
    userState: { type: String, required: true },
    userPincode: { type: String, required: true },
    address: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, default: "pending", required: true },
    date: { type: String, required: true },
  },
  { timestamps: true },
);
mongoose.models = {};
export default mongoose.model("Order", OrderSchema);
