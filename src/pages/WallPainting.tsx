import ScrollToTop from "@/components/ScrollToTop";
import { Star } from "lucide-react";

export default function WallPainting() {
  const services = [
    {
      id: 1,
      title: "Bedroom Wall Painting",
      description: "Smooth finishing with premium quality paint.",
      price: "₹1,499",
      image:
        "https://i.pinimg.com/1200x/96/6a/36/966a36ae59129511df896b03bf81fa78.jpg",
      rating: 4.7,
    },
    {
      id: 2,
      title: "Living Room Painting",
      description: "Modern color themes with professional work.",
      price: "₹2,999",
      image:
        "https://i.pinimg.com/1200x/a5/31/30/a53130e695f218d9166b719413a7d644.jpg",
      rating: 4.8,
    },
    {
      id: 3,
      title: "Office Wall Painting",
      description: "Dust-free, fast, and high-quality finish.",
      price: "₹3,499",
      image:
        "https://i.pinimg.com/1200x/13/54/5f/13545f4db3ee3da5427c99f08979e119.jpg",
      rating: 4.6,
    },
    {
      id: 4,
      title: "Kids Room Painting",
      description: "Colorful designs curated for children.",
      price: "₹1,999",
      image:
        "https://i.pinimg.com/736x/50/07/7f/50077f1f0ff04b0d3919cae1b4c9cb6d.jpg",
      rating: 4.9,
    },
    {
      id: 5,
      title: "Texture Wall Painting",
      description: "3D textured paint for stunning wall visuals.",
      price: "₹4,499",
      image:
        "https://i.pinimg.com/736x/7b/b3/c6/7bb3c63de83c33b9a7297173a9d5149a.jpg",
      rating: 4.8,
    },
  ];

  return (
    <div>
      <ScrollToTop />
      <div className="w-full h-20 bg-amber-300 text-3xl font-bold text-gray-800 mb-6 py-6 text-center shadow-sm">
        Wall Painting Services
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
                    (3.6M reviews)
                  </span>
                </div>

                <div className="flex items-center text-sm text-gray-800 gap-2 mt-2">
                  <span className="font-semibold">{service.price}</span>·
                  <span className="text-gray-500">2 hrs 40 mins</span>
                </div>

                <p className="text-green-600 text-xs mt-1">₹519 per room</p>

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
                  1 ROOM
                </div>

                <button className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-white border border-purple-500 text-purple-600 px-3 py-0.5 rounded-md font-semibold text-xs shadow-sm hover:bg-purple-50 transition">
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
