import React, { useState } from "react";
import { FaPhone } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { FaUserLarge } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { IoMdMenu } from "react-icons/io";
import ProfileMenu from "../Menu/ProfileMenu";
("./index.js");

const Navbaaar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const logo = [
    {
      img: "https://cdn.vectorstock.com/i/500p/73/77/lightning-bolt-3d-icon-symbol-of-electricity-vector-54927377.jpg",
    },
  ];
  const catgory = [
    {
      id: "Mobile",
      catgory: "Mobile",
      name: "Mobils",
      image:
        "https://rukminim2.flixcart.com/fk-p-flap/128/128/image/5f2ee7f883cdb774.png?q=100",
    },
    {
      id: "laptop",
      catgory: "laptop",
      name: "Laptop",
      image:
        "https://rukminim2.flixcart.com/fk-p-flap/128/128/image/af646c36d74c4be9.png?q=100",
    },
    {
      id: " headphone",
      name: " Headphone",
      catgory: "audio",
      image:
        " https://static.vecteezy.com/system/resources/previews/007/642/164/non_2x/headphone-earphone-headset-for-music-line-pop-art-potrait-logo-colorful-design-with-dark-background-abstract-illustration-vector.jpg",
    },
    {
      id: "electonicsItems",
      catgory: "electonicsItems",
      name: "electonics",
      image:
        "https://rukminim1.flixcart.com/fk-p-flap/128/128/image/e90944802d996756.jpg?q=100",
    },
    {
      id: "Smartwatch",
      name: "Smartwatch",
      catgory: "Smartwatch",
      image:
        "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQRbJ3iWwZn2ZnTj0gEZsxv1Jy3TOpfX_-xaSGUxXDhpz-Fz2QV0y7mui1fWQQMx_fU97Is5W6C09OQj2ubzBJonHdiZ0y1XVa4ql8ezb97YJHIgyyvBOKx",
    },
  ];

  return (
    <>
      <div>
        <header className="bg-[#1E1F29] text-white w-full  flex justify-center">
          <div className="flex p-3 gap-7 con">
            <span className="flex items-center gap-1">
              {" "}
              <FaPhone /> +91 6377462062
            </span>
            <span className="flex items-center gap-1">
              <MdOutlineEmail /> rahul9024771198@gmail.com
            </span>
          </div>
        </header>
        <nav className="flex  mdq p-3 justify-center md:w-full gap-14  bg-gray-50 shadow-lg">
          <div className="flex  gap-2 items-center">
            {logo.map((item, idx) => (
              <img
                key={idx}
                src={item.img}
                alt="logo"
                className="w-[40px] rounded bg-white"
              />
            ))}
            <NavLink to="/">
              <h1 className="text-3xl  font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-transparent bg-clip-text animate-pulse tracking-wide drop-shadow-lg">
                Electronic
              </h1>
            </NavLink>
          </div>
          <div className="Signup border-2 w-[400px] rounded-md  overflow-hidden">
            <input
              type="text"
              className="w-full  h-full rounded-md outline-0 px-3"
              placeholder="Search your..."
            />
          </div>
          <div className="flex  gap-2">
            <NavLink to="/RegisterPage">
              <button
                className=" Signup px-6  py-2 font-bold text-white rounded-xl 
                bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 
               hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500 
              transition-all duration-300 shadow-lg shadow-purple-500/50"
              >
                Signup
              </button>
            </NavLink>

            <NavLink to="/path">
              <button
                className="Signup  px-6 flex items-center gap-1 py-2 font-bold text-white rounded-xl 
                bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 
                hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500 
                 transition-all duration-300 shadow-lg shadow-purple-500/50 "
              >
                <span className=" Cart"> Cart</span>
                <span className="no-underline">
                  <FaShoppingCart />
                </span>
              </button>
            </NavLink>
            <button
              className="Signup w-10 h-10 items-center justify-center rounded-full flex  gap-1  font-bold text-white  
                bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 
               hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500 
              transition-all duration-300 shadow-lg shadow-purple-500/50"
            >
              <FaUserLarge />
            </button>
          </div>
          <div className="relative hidden">
            <div className="flex justify-around gap-1">
              <div className="flex justify-center items-center h-full w-full">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="w-12 h-12 flex items-center justify-center rounded-full font-bold text-white  
                       bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500  
                       hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500   
                       transition-all duration-300 shadow-lg shadow-purple-500/50"
                >
                  <IoMdMenu className="text-xl" />
                </button>
              </div>

              <NavLink to="/path" className="flex justify-center items-center">
                <div className="flex items-center justify-center  w-12 h-12 rounded-full font-bold text-white  bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg shadow-purple-500/50">
                  <FaShoppingCart className="text-lg" />
                </div>
              </NavLink>
            </div>

            {isOpen && (
              <div
                className="fixed inset-0 bg-black/50 z-40"
                onClick={() => setIsOpen(false)}
              ></div>
            )}

            <div
              className={`fixed top-0 left-0 h-full justify-between  bg-white shadow-lg z-50 transform transition-transform duration-300 
               ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
              <div className="flex  gap-2 items-center  bg-blue-600 p-2">
                {logo.map((item, idx) => (
                  <img
                    key={idx}
                    src={item.img}
                    alt="logo"
                    className="w-[40px] rounded bg-white"
                  />
                ))}
                <NavLink to="/">
                  <h1 className="text-3xl  font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-transparent bg-clip-text animate-pulse tracking-wide drop-shadow-lg">
                    Electronic
                  </h1>
                </NavLink>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-red-700 mx-10 font-bold hover:text-red-900 text-5xl "
                >
                  X
                </button>
              </div>
              <div
                className="flex justify-end p-2 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 
                       hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500 
                         transition-all duration-300 shadow-lg shadow-purple-500/50"
              ></div>

              <ProfileMenu />
            </div>
          </div>
        </nav>

        <div className="inp">
          <div className="w-[400px]  mx-auto hidden ser rounded-md p-[2px]  bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
            <div className="bg-white rounded-md  overflow-hidden">
              <input
                type="text"
                className="w-full h-full px-3 py-2 rounded-md outline-none"
                placeholder="Search your..."
              />
            </div>
          </div>
        </div>
        <div className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 flex   justify-evenly py-3">
          {catgory.map((items) => (
            <div key={items.id} className="flex flex-col items-center w-14">
              <img
                src={items.image}
                alt={items.name}
                className="w-14 h-14 object-cover rounded-full border-2 border-white/30"
              />
              <h1 className="text-[rgba(255,255,255,0.7)] text-sm mt-2 text-center">
                {items.name}
              </h1>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbaaar;
