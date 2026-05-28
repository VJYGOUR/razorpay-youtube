import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
  try {
    const { products } = req.body;

    // 1. get product ids
    const productIds = products.map((item) => item._id);

    // 2. fetch real products from DB
    const dbProducts = await Product.find({
      _id: { $in: productIds },
    });

    // 3. calculate secure total
    let totalAmount = 0;

    products.forEach((cartItem) => {
      const product = dbProducts.find((p) => p._id.toString() === cartItem._id);

      totalAmount += product.price * cartItem.qty;
    });

    // 4. create local order (pending)
    const order = await Order.create({
      products,
      amount: totalAmount,
      paymentStatus: "pending",
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
