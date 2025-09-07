import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend_assets/assets";
import { useRef } from "react";
import {toast} from 'react-toastify'
import { useNavigate } from "react-router";

const Contact = () => {
  
  
  return (
    <div className="flex flex-col md:flex-row items-center justify-center p-6 bg-gray-100 min-h-screen">
      <div className="md:w-1/2 flex flex-col items-center mb-6 md:mb-0 text-center">
        <img
          src={assets.contact_img}
          alt="Contact Us"
          className="w-full max-w-sm rounded-lg shadow-lg mb-4"
        />

        <p className="text-gray-600 text-lg mb-1">
          <strong>Address:</strong> Patia, Bhubaneswar, 751010
        </p>
        <p className="text-gray-600 text-lg mb-1">
          <strong>Email:</strong>shopnow@gmail.com
        </p>
        <p className="text-gray-600 text-lg mb-1">
          <strong>Phone:</strong> +123 456 7890
        </p>
      </div>
    </div>
  );
};

export default Contact;
