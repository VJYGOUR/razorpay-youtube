import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border">
      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={product.image}
          className="h-52 w-full object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <h2 className="font-bold text-lg truncate">{product.name}</h2>

        <p className="text-gray-600 font-semibold mt-1">₹{product.price}</p>

        {/* BUTTON */}
        <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
