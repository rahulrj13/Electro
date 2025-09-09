import React, { useState, useEffect } from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
{
  "index.css";
}
const HomePage3 = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:9000/electronic/products/items")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="relative w-full border p-3 " >
        <div onClick={scrollLeft} className="w-[50px] cursor-pointer h-[100px] z-auto absolute flex justify-center items-center left-2 top-1/2  -translate-y-1/2  bg-gradient-to-t from-purple-500 to-pink-500 ">
          <button onClick={scrollLeft} className="  text-white  ">
            <ChevronLeft />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="w-full flex gap-5 overflow-x-auto scroll-smooth no-scrollbar px-10 bg-gradient-to-br from-[#ffffff] via-[#f8fafc] to-[#e2e8f0]"
        >
          {products.slice(15, 25).map((item, index) => (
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
        <div  onClick={scrollRight} className="absolute cursor-pointer w-[50px] flex  justify-center  items-center h-[100px]  right-3 top-1/2 -translate-y-1/2 bg-gradient-to-t from-purple-500 to-pink-500 ">
          <button
            onClick={scrollRight}
            className="  text-white"
          >
            <ChevronRight  />
          </button>
        </div>
      </div>
      
    </>
  );
};

export default HomePage3;
