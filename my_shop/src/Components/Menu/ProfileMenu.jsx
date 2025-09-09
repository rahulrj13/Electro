import React from "react";
import { FaUserLarge } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useState } from "react";
const ProfileMenu = () => {
    
    const logo = [
        {
          img: "https://cdn.vectorstock.com/i/500p/73/77/lightning-bolt-3d-icon-symbol-of-electricity-vector-54927377.jpg",
        },
      ];
  return (
    <>
      <div className=" bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 ">
        <div className="space-y-5 w-full gap-4">
       
          <button className="text-black flex gap-3 items-center  justify-between p-3 ">
           <FaUserLarge className="text-5xl bg-pink-300 p-1 rounded-full text-purple-500 "/>Profile
            </button>
          <hr  className="h-1"/>
        
         
         
        </div>
      </div>
    </>
  );
};

export default ProfileMenu;
