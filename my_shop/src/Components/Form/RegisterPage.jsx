import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const RegisterPage = ({ onClick, children }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
   
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Form submitted:", formData);
   
  };
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    if (onClick) onClick();
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="flex flex-col md:flex-row bg-white shadow-lg  overflow-hidden max-w-5xl w-full">
        
        <div className="md:w-1/2 ">
          <img
            src="https://thumbs.dreamstime.com/b/many-used-modern-electronic-gadgets-use-white-floor-reuse-recycle-concept-top-view-153892434.jpg"
            alt="Appliances"
            className="w-full h-full object-cover"
          />
        </div>

       
        <div className="md:w-1/2 p-10 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Register
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

<button
      onClick={handleClick}
      className={`relative px-6 py-2 font-semibold rounded-lg text-white overflow-hidden transition-all duration-500 transform
        bg-gradient-to-r from-blue-500 to-indigo-500
        hover:scale-110 hover:shadow-2xl
        focus:outline-none
      `}
    >
   Rigster
      <span className="absolute top-0 left-0 w-full h-full border-2 border-white rounded-lg animate-pulse pointer-events-none"></span>
      {/* {loading ? (
        <div className="flex items-center justify-center space-x-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
         
        </div>
      ) : (
        children
      )} */}
    </button>
          </form>

          <p className="text-center text-gray-500 mt-4">
            Already have an account?{" "}
            <NavLink to="/LoginPage">
              Login
            </NavLink>
            
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
