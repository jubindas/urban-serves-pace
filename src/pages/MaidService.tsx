import ScrollToTop from "@/components/ScrollToTop";
import { Star } from "lucide-react";

export default function MaidService() {
  const services = [
    {
      id: 1,
      title: "Full-Day Maid",
      description: "8 hours daily — cleaning, dusting, basic chores.",
      price: "₹799/day",
      image:
        "https://i.pinimg.com/1200x/71/37/e4/7137e4c986964d03d08ba3992a6ca0bd.jpg",
      rating: 4.8,
    },
    {
      id: 2,
      title: "Morning Cleaning Maid",
      description: "Daily 2-hour deep cleaning service.",
      price: "₹399/day",
      image:
        "https://i.pinimg.com/736x/e7/f5/f1/e7f5f1fa898fd6e588bce78ee2c7f048.jpg",
      rating: 4.7,
    },
    {
      id: 3,
      title: "Cooking Maid",
      description: "Home-made meals prepared with hygiene & freshness.",
      price: "₹999/day",
      image:
        "https://i.pinimg.com/736x/3c/01/a8/3c01a83d30d2b572f575b29e9c995c03.jpg",
      rating: 4.9,
    },
    {
      id: 4,
      title: "Part-Time Maid",
      description: "Flexible 1–3 hour cleaning and home help.",
      price: "₹249/day",
      image:
        "https://i.pinimg.com/736x/12/0e/0b/120e0b35262bf11eb5581a0f8908d1f2.jpg",
      rating: 4.6,
    },
    {
      id: 5,
      title: "Deep Cleaning Maid",
      description: "Stain removal, bathroom cleaning & floor scrubbing.",
      price: "₹1,499/day",
      image:
        "https://i.pinimg.com/1200x/a8/11/b9/a811b988e944dd994c5783ed64f5372a.jpg",
      rating: 4.8,
    },
  ];

  return (
    <div>
      <ScrollToTop />
      <div className="w-full h-20 bg-amber-300 text-3xl font-bold text-gray-800 mb-6 py-6 text-center shadow-sm">
        Maid Services
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-4 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-9 mt-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="
                flex bg-white rounded-xl shadow-sm 
                p-3 border border-gray-200
                gap-5
              "
            >
              <div className="flex-1">
                <h3 className="text-[15px] font-semibold">{service.title}</h3>

                <div className="flex items-center text-sm text-gray-700 gap-1 mt-1">
                  <Star size={14} className="text-yellow-500" />
                  <span className="text-gray-900 font-semibold">
                    {service.rating}
                  </span>
                  <span className="text-gray-400 ml-1 text-xs">
                    (3.2k reviews)
                  </span>
                </div>

                <div className="flex items-center text-sm text-gray-800 gap-2 mt-2">
                  <span className="font-semibold">{service.price}</span>·
                  <span className="text-gray-500">Daily Service</span>
                </div>

                <p className="text-green-600 text-xs mt-1">Verified Maids</p>

                <p className="text-gray-600 text-xs mt-2 leading-tight">
                  {service.description}
                </p>

                <button className="text-purple-600 text-xs font-semibold mt-3">
                  View details
                </button>
              </div>

              <div className="relative w-28 h-24 shrink-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover rounded-lg"
                />

                <div className="absolute top-1 left-1 bg-black bg-opacity-70 text-white text-[10px] px-1.5 py-0.5 rounded-md">
                  1 PERSON
                </div>

                <button className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-white border border-purple-500 text-purple-600 px-3 py-0.5 rounded-md font-semibold text-xs shadow-sm hover:bg-purple-50">
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
