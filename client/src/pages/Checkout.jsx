import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { totalPrice } = useCart();

  const handlePay = async () => {
    alert("Razorpay integration will come next step");
  };

  return (
    <div className="p-6">
      <h1>Checkout</h1>

      <h2>Total: ₹{totalPrice}</h2>

      <button onClick={handlePay} className="bg-black text-white p-2 mt-3">
        Pay Now
      </button>
    </div>
  );
};

export default Checkout;
