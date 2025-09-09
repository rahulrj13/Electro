import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto py-10 px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
     
        <div>
          <h2 className="text-xl font-bold mb-2">ElectroMart</h2>
          <p className="text-gray-400 text-sm">
            Your one-stop shop for the latest gadgets, electronics, and
            accessories.
          </p>
        </div>

       
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="text-gray-400 text-sm space-y-1">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Shop</li>
            <li className="hover:text-white cursor-pointer">Deals</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
          </ul>
        </div>

    
        <div>
          <h3 className="font-semibold mb-2">Customer Support</h3>
          <ul className="text-gray-400 text-sm space-y-1">
            <li className="hover:text-white cursor-pointer">Shipping Info</li>
            <li className="hover:text-white cursor-pointer">Returns</li>
            <li className="hover:text-white cursor-pointer">Warranty</li>
            <li className="hover:text-white cursor-pointer">Help Center</li>
          </ul>
        </div>

      
        <div>
          <h3 className="font-semibold mb-2">Stay Updated</h3>

          <div className="flex gap-4 mt-2 text-lg">
            <a href="#" className="hover:text-blue-600">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-pink-500">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-400">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-red-600">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 text-gray-400 text-sm text-center py-4">
        © 2025 ElectroMart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
