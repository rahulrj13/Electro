import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ShopingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:9000/electronic/products/items")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => String(p.id) === String(id));
        setProduct(found);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 text-lg animate-pulse">
          ⚡ Loading product details...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <p className="text-red-600 text-xl font-semibold">
          ❌ Product not found
        </p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          ⬅ Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <img
        src={product.image}
        alt={product.name}
        className="w-[300px] mx-auto"
      />
      <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
      <p className="text-green-600 font-bold text-lg">₹{product.price}</p>
      {product.original_price && (
        <p className="text-gray-400 line-through">₹{product.original_price}</p>
      )}
      <p className="text-sm mt-2">⭐ {product.rating || "4.5"} / 5</p>
    </div>
  );
};

export default ShopingPage;
