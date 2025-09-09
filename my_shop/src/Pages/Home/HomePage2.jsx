import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HomePage2 = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:9000/electronic/products/items")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data) {
          setProducts([data]);
        } else {
          setProducts([]);
        }
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-500 animate-pulse">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="w-full p-10 grid grid-cols-2 gap-6 hidden res bg-gradient-to-br from-[#ffffff] via-[#f8fafc] to-[#e2e8f0]">
      {Array.from({ length: Math.ceil(Math.min(products.length, 15) / 4) }).map(
        (_, i) => (
          <div
            key={i}
            className="border rounded-xl shadow p-4 grid grid-cols-2 gap-4"
          >
            {products.slice(i * 4, i * 4 + 4).map((item) => {
              const displayPrice =
                typeof item?.price === "string"
                  ? item.price
                  : item?.dealPrice || item?.price?.dealPrice || "N/A";

              return (
                <div
                  key={item?.id}
                  onClick={() => navigate(`/shoppingPage/${item?.id}`)}
                  className="border p-2 flex flex-col items-center rounded-lg cursor-pointer hover:shadow-md transition"
                >
                  <img
                    src={item?.image}
                    alt={item?.name || "Product"}
                    className="w-[100px] h-[100px] object-contain"
                  />
                  <p className="mt-2 text-sm font-semibold text-center line-clamp-2">
                    {item?.name?.slice(0, 20)}
                  </p>
                  <p className="mt-2 text-sm text-gray-600">₹{displayPrice}</p>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
};

export default HomePage2;
