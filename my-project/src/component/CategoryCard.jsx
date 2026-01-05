import React from "react";
import { useNavigate } from "react-router-dom";
const CategoryCard = ({ label, description, image }) => {
  const nav = useNavigate();
  return (
    <div className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden mt-20">
      {/* Image */}
      <img
        src={image}
        alt="People working outdoors"
        className="w-full h-56 object-cover"
      />

      {/* Content */}
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">{label}</h2>

        <p className="text-gray-600 mb-6 h-[4.5rem] overflow-hidden">
          {description}
        </p>

        <button 
        onClick={(()=> nav(`/about/category-item/${label}`))}
        className="px-5 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
          READ MORE
        </button>
      </div>
    </div>
  );
};

export default CategoryCard;
