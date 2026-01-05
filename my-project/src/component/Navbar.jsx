import { Search } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const nav = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-blue-600 p-4 z-50">
      <div className="container mx-auto flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-white text-3xl font-bold">My Websites</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-white font-bold">Home</Link>
          <Link to="/about" className="text-white font-bold">About</Link>
          <Link to="/contact" className="text-white font-bold">Contact</Link>

          {/* Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="text-white font-bold"
            >
              Services
            </button>
            {isDropdownOpen && (
              <div className="absolute bg-black text-white mt-2 w-32 rounded">
                <p className="px-4 py-2 hover:bg-green-500">MERN</p>
                <p className="px-4 py-2 hover:bg-green-500">PHP</p>
                <p className="px-4 py-2 hover:bg-green-500">Python</p>
              </div>
            )}
          </div>
          <button
            onClick={() => nav('/signup')}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold"
          >
            Sign Up
          </button>
          <button
            onClick={() => nav('/login')}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold"
          >
            Login
          </button>
        </div>

        {/* Search */}
        <div className="relative hidden md:block">
          <input
            type="search"
            placeholder="Search..."
            className="rounded-lg px-4 py-2"
          />
          <Search className="absolute right-3 top-2.5 text-gray-500" />
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-600 p-4">
          <Link to="/" className="block text-white py-2">Home</Link>
          <Link to="/about" className="block text-white py-2">About</Link>
          <Link to="/contact" className="block text-white py-2">Contact</Link>
        </div>
      )}
    </nav>
  );
};


export default Navbar;
