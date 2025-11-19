import { Search } from "lucide-react";

import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      {/* Banner Section */}
      <div
        className="w-full h-[45vh] md:h-[60vh] bg-cover bg-center relative flex flex-col justify-center items-center text-center px-4"
        style={{
          backgroundImage: "url('/uspbanner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 w-full mt-35 sm:mt-60 md:mt-60 lg:mt-66">
          <div
            className="flex items-center w-full mt-43
              max-w-lg sm:max-w-xl md:max-w-3xl 
              bg-white/90 backdrop-blur-md border border-white/60
              rounded-full shadow-lg px-4 py-3 mx-auto gap-3"
          >
            <Search className="text-gray-500" size={22} />

            <input
              type="text"
              placeholder="Search services…"
              className="w-full px-2 py-2 text-base md:text-lg bg-transparent
                         focus:outline-none text-gray-800 placeholder-gray-500"
            />

            <button
              className="bg-green-700 hover:bg-green-800 transition text-white 
                         font-semibold px-5 md:px-7 py-2 md:py-3 text-sm md:text-base rounded-full"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="w-full max-w-6xl mx-auto px-4 py-10 mt-15 ">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8">
          Our Popular Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Link
            to="/wall-painting"
            className="bg-[#e2e5dd] shadow-lg rounded-xl p-5 hover:shadow-2xl transition-all duration-300 block"
          >
            <img
              src="https://i.pinimg.com/736x/63/ba/8b/63ba8b45cada2398686def9c0e65dfb4.jpg"
              alt="Wall Painting"
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="text-lg font-bold mt-4">Wall Painting</h3>
            <p className="text-gray-600 text-sm mt-2">
              Professional home and office wall painting services.
            </p>
          </Link>

          <Link
            to="/maid-service"
            className="bg-[#e2e5dd] shadow-lg rounded-xl p-5 hover:shadow-2xl transition-all duration-300 block"
          >
            <img
              src="https://i.pinimg.com/1200x/d8/5e/21/d85e2128a91c753b2e05dccc7bf893f1.jpg"
              alt="Maid"
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="text-lg font-bold mt-4">Maid Service</h3>
            <p className="text-gray-600 text-sm mt-2">
              Hire trusted and verified maid services.
            </p>
          </Link>

          <Link
            to="/home-cleaning"
            className="bg-[#e2e5dd] shadow-lg rounded-xl p-5 hover:shadow-2xl transition-all duration-300 block"
          >
            <img
              src="https://i.pinimg.com/1200x/77/e5/7e/77e57e5a09caf5d188cfbf02502154c6.jpg"
              alt="Cleaning"
              className="w-full h-40 object-cover rounded-lg"
            />
            <h3 className="text-lg font-bold mt-4">Home Cleaning</h3>
            <p className="text-gray-600 text-sm mt-2">
              Deep cleaning and housekeeping services.
            </p>
          </Link>
        </div>
      </div>

      {/* Comming soon part*/}
      <div className="w-full max-w-6xl mx-auto px-4 py-16 mt-16 bg-amber-100 rounded-xl shadow-md text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Coming Soon</h2>
        <p className="text-lg text-gray-700 mb-8">
          Exciting new services are on the way! Stay tuned for updates.
        </p>

        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-amber-600"></div>
        </div>
      </div>
    </>
  );
}
