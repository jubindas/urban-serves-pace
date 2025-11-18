import { useState, useEffect } from "react";

import { Link } from "react-router-dom";

import logo from "../assets/logo.png";

export default function Navbar() {

  const [open, setOpen] = useState(false);
  
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        w-full z-50 transition-all duration-300 border-b-2
        ${
          isSticky
            ? "fixed top-0 bg-white/95 shadow-lg backdrop-blur-md animate-slideDown"
            : "bg-white"
        }
      `}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-2 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Logo"
            className="w-17 h-17 object-contain drop-shadow-md"
          />

          <h1 className="text-xl font-bold text-green-700 leading-tight tracking-wide">
            URBAN <span className="text-yellow-600">SERVES</span> PACE
          </h1>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-gray-900 font-medium">
          <Link to="/" className="hover:text-yellow-600 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-yellow-600 transition">
            About Us
          </Link>
          <Link to="/services" className="hover:text-yellow-600 transition">
            Services
          </Link>
          <Link to="/blog" className="hover:text-yellow-600 transition">
            Blog
          </Link>

          <Link
            to="/login"
            className="bg-green-400 text-gray-900 font-semibold px-4 py-2 ml-6 rounded-full hover:bg-green-500 transition"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl focus:outline-none"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden bg-white shadow-md transition-all overflow-hidden duration-300 ${
          open ? "max-h-64" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4 text-lg font-medium text-gray-900">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-600"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-600"
          >
            About Us
          </Link>
          <Link
            to="/services"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-600"
          >
            Services
          </Link>
          <Link
            to="/blog"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-600"
          >
            Blog
          </Link>

          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="bg-yellow-400 text-center text-gray-900 font-semibold px-4 py-2 rounded-full hover:bg-yellow-500 transition"
          >
            Login
          </Link>
        </ul>
      </div>
    </nav>
  );
}
