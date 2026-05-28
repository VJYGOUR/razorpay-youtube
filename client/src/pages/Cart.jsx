import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, totalPrice } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6 text-center">
        Your Shopping Cart 🛒
      </h1>

      {/* EMPTY CART */}
      {cart.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-xl font-semibold text-gray-600">
            Your cart is empty
          </h2>
          <Link to="/">
            <button className="mt-4 bg-black text-white px-6 py-2 rounded-xl">
              Continue Shopping
            </button>
          </Link>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {/* LEFT - CART ITEMS */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="bg-white shadow-md rounded-2xl p-4 flex items-center justify-between hover:shadow-lg transition"
              >
                {/* PRODUCT INFO */}
                <div>
                  <h2 className="font-bold text-lg">{item.name}</h2>

                  <p className="text-gray-600 mt-1">
                    ₹{item.price} × {item.qty}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Subtotal: ₹{item.price * item.qty}
                  </p>
                </div>

                {/* REMOVE BUTTON */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* RIGHT - SUMMARY BOX */}
          <div className="bg-white shadow-lg rounded-2xl p-6 h-fit sticky top-6">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="flex justify-between mb-2 text-gray-700">
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-700">
              <span>Total</span>
              <span className="font-bold text-black">₹{totalPrice}</span>
            </div>

            <hr className="my-4" />

            <Link to="/checkout">
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition">
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
