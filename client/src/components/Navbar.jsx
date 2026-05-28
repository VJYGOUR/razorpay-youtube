import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <div className=" fixed top-0 z-10 w-full bg-black text-white p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">
        Shop
      </Link>

      <div className="flex gap-6 items-center">
        {/* ⭐ AMAZON CART BADGE */}
        <Link to="/cart" className="relative">
          🛒 Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
