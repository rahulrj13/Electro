import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
{
  ("image.css");
}
const HomePage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:9000/electronic/products/items")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl font-semibold text-gray-600 animate-pulse">
          Loading products...
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="w-full p-10 lpt bg-gradient-to-br from-[#ffffff] via-[#f8fafc] to-[#e2e8f0]">
        <div className="grid grid-cols-4 grid-rows-3 gap-6 justify-center ">
          {products[0] && (
            <div
              key={products[0].id}
              onClick={() => navigate(`/ShopingPage/${products[0].id}`)}
            >
              <div className="border p-2 flex flex-col items-center ">
                <img
                  src={products[0].image}
                  alt={products[0].name}
                  className="w-[150px]"
                />
                <p className="mt-2 font-semibold">
                  {products[0].name.slice(0, 15)}
                </p>
                <p className="text-gray-500">{products[0].price}</p>
              </div>
            </div>
          )}

          {products[2] && (
            <div
              key={products[2].id}
              onClick={() => navigate(`/ShopingPage/${products[2].id}`)}
              className="row-span-2 col-span-2 border flex flex-col justify-center items-center p-4 cursor-pointer"
            >
              <img
                src={products[2].image}
                alt={products[2].name}
                className="max-h-[400px] mx-auto"
              />
              <p className="mt-2 font-semibold">
                {products[2].name.slice(0, 50)}
              </p>
              <p className="text-gray-500">{products[2].price}</p>
            </div>
          )}

          {products[3] && (
            <div
              key={products[3].id}
              onClick={() => navigate(`/ShopingPage/${products[2].id}`)}
            >
              <div className="border  p-2 flex flex-col items-center">
                <img
                  src={products[3].image}
                  alt={products[3].name}
                  className="w-[150px]"
                />
                <p className="mt-2 font-semibold">
                  {products[3].name.slice(0, 15)}
                </p>
                <p className="text-gray-500">{products[3].price}</p>
              </div>
            </div>
          )}

          {products[1] && (
            <div
              key={products[1].id}
              onClick={() => navigate(`/ShopingPage/${products[1].id}`)} // fix id bhi
            >
              <div className="border p-2 flex flex-col items-center">
                <img
                  src={products[1].image} // ✅ ab sahi product ka image aayega
                  alt={products[1].name}
                  className="w-[150px]"
                />
                <p className="mt-2 font-semibold">
                  {products[1].name.slice(0, 15)}
                </p>
                <p className="text-gray-500">{products[1].price}</p>
              </div>
            </div>
          )}

          {products[4] && (
            <div
              key={products[4].id}
              onClick={() => navigate(`/ShopingPage/${products[4].id}`)} // fix
            >
              <div className="border p-2 flex flex-col items-center">
                <img
                  src={products[4].image} 
                  alt={products[4].name}
                  className="w-[150px]"
                />
                <p className="mt-2 font-semibold">
                  {products[4].name.slice(0, 15)}
                </p>
                <p className="text-gray-500">{products[4].price}</p>
              </div>
            </div>
          )}

          {products.slice(5, 9).map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(`/ShopingPage/${item.id}`)}
              className="border  p-2 flex flex-col items-center"
            >
              <img src={item.image} alt={item.name} className="w-[150px]" />
              <p className="mt-2 font-semibold">{item.name.slice(0, 15)}</p>
              <p className="text-gray-500">{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePage;
