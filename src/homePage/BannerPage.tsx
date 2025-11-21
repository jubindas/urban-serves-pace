/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BannerPage() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const navigate = useNavigate();

  const SERVICES = [
    "Home Cleaning",
    "Wall Painting",
    "Maid Service",
    "Deep Cleaning",
    "Kitchen Cleaning",
    "Bathroom Cleaning",
    "Sofa Cleaning",
    "Carpet Cleaning",
    "Move-In/Move-Out Cleaning",
    "Water Tank Cleaning",
  ];

  const CLEANING_SERVICES = [
    "Deep Cleaning",
    "Kitchen Cleaning",
    "Bathroom Cleaning",
    "Sofa Cleaning",
    "Carpet Cleaning",
    "Move-In/Move-Out Cleaning",
    "Water Tank Cleaning",
  ];

  const handleChange = (e: any) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setSuggestions([]);
      return;
    }

    const filtered = SERVICES.filter((service) =>
      service.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(filtered);
  };

  const selectSuggestion = (service: string) => {
    setQuery(service);
    setSuggestions([]);

    if (CLEANING_SERVICES.includes(service)) {
      navigate("/wall-painting");
      return;
    }

    const slug = service.toLowerCase().replace(/\s+/g, "-");
    navigate(`/${slug}`);
  };

  return (
    <>
      <div
        className="w-full h-[45vh] md:h-[60vh] bg-cover bg-center relative flex flex-col justify-center items-center text-center px-4"
        style={{ backgroundImage: "url('/uspbanner.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 w-full mt-35 sm:mt-60 md:mt-60 lg:mt-66">
          <div
            className="relative flex items-center w-full mt-43
            max-w-lg sm:max-w-xl md:max-w-3xl 
            bg-white/95 backdrop-blur-md border border-white/70
            rounded-full shadow-xl px-4 py-3 mx-auto gap-3"
          >
            <Search className="text-gray-500" size={22} />

            <input
              type="text"
              value={query}
              onChange={handleChange}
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

            {suggestions.length > 0 && (
              <div className="absolute top-full left-0 w-full bg-white shadow-xl rounded-xl mt-2 z-20 py-1 border border-gray-100">
                {suggestions.map((service, i) => (
                  <div
                    key={i}
                    onClick={() => selectSuggestion(service)}
                    className="px-4 py-3 hover:bg-gray-100 cursor-pointer rounded-lg text-gray-800 transition"
                  >
                    {service}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
