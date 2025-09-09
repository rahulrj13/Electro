import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const HomePage5 = () => {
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
    <>
     <div className="grid grid-cols-2 md:grid-cols-5 gap-4 w-full">

      {products.slice(64, 84).map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => navigate(`/shoppingPage/${item?.id}`)}
              className="w-[250px] p-3 bg-gradient-to-r from-[#ffffff] via-[#f8fafc] to-[#e2e8f0] border  flex-shrink-0 "
            >
              <img
                src={item.image}
                alt={item.name || "Product"}
                className="w-[150px] h-[150px] object-contain mx-auto "
              />
              <div className="text-center mt-3">
                <p className="font-semibold text-gray-800">
                  {item.name?.substring(0, 18)}
                  {item.name?.length > 18 ? "..." : ""}
                </p>
                <p className="text-gray-600 font-medium">{item.price}</p>
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default HomePage5;
