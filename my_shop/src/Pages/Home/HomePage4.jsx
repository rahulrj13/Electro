import React, { useState, useEffect } from "react";
{
  ("index.js");
}
import { useNavigate } from "react-router-dom";
const HomePage4 = () => {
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

  return (
    <div className="w-full p-10 grid grid-cols-3 gap-6  crd">
      {Array.from({
        length: Math.ceil(products.slice(0,10 ).length / 4),
      }).map((_, i) => (
        <div
          key={i}
          onClick={() => navigate(`/shoppingPage/${item?.id}`)}
          className="border p-4 grid grid-cols-2 gap-4 bg-gradient-to-br bg-gray-100"
        >
          {products
            .slice(26, 40)
            .slice(i * 4, i * 4 + 4)
            .map((item, index) => {
              return (
                <div
                  key={index}
                  className="border p-2 flex flex-col items-center rounded-md"
                >
                  <img
                    src={item?.image}
                    alt={item?.name}
                    className="w-[100px] h-[100px] object-contain"
                  />
                  <p className="mt-2 text-sm font-semibold text-center line-clamp-2">
                    {item.name}
                  </p>
                  <p className="mt-2 text-sm text-gray-600">{item?.price}</p>

                </div>
              );
            })}
        </div>
      ))}
    </div>
  );
};

export default HomePage4;
