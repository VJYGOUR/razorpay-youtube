import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await API.get("/products");
      setProducts(data);
    };

    fetchProducts();
  }, []);
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 via-white to-gray-100">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <div className="px-6 pt-20 pb-6 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Shop Smarter, <span className="text-black">Faster</span>
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          Premium products. Fast checkout. Modern experience.
        </p>

        {/* SEARCH UI (ONLY UI) */}
        <div className="mt-6 flex justify-center">
          <div className="flex items-center bg-white shadow-lg rounded-full px-4 py-2 w-full max-w-xl border">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full outline-none px-3"
            />
            <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* SECTION TITLE */}
      <div className="px-6 mt-10">
        <h2 className="text-2xl font-bold tracking-tight">
          Trending Products 🔥
        </h2>
        <p className="text-gray-500">Handpicked items for you</p>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div
              key={p._id}
              className="transform hover:scale-105 transition duration-300"
            >
              <ProductCard product={p} />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 mt-10">
            No products found 😔
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
