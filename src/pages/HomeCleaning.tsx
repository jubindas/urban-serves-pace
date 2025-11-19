import ScrollToTop from "@/components/ScrollToTop";
import { Star } from "lucide-react";

export default function HomeCleaning() {
  const services = [
    {
      id: 1,
      title: "Full Home Deep Cleaning",
      description:
        "Complete home cleaning with kitchen, bathrooms, floors, and furniture.",
      price: "₹2,499",
      image:
        "https://i.pinimg.com/1200x/77/e5/7e/77e57e5a09caf5d188cfbf02502154c6.jpg",
      rating: 4.9,
    },
    {
      id: 2,
      title: "Kitchen Deep Cleaning",
      description:
        "Degreasing, stain removal, exhaust cleaning & cabinet wipe-down.",
      price: "₹999",
      image:
        "https://i.pinimg.com/1200x/d1/02/c7/d102c7b8046f312ae4ccb770ebacb635.jpg",
      rating: 4.8,
    },
    {
      id: 3,
      title: "Bathroom Deep Cleaning",
      description:
        "Tiles, floors, WC, sink, tap polishing & hard-stain scrubbing.",
      price: "₹699",
      image:
        "https://i.pinimg.com/1200x/0a/be/53/0abe536fbeaa28d9af2266a2a9687393.jpg",
      rating: 4.7,
    },
    {
      id: 4,
      title: "Sofa & Upholstery Cleaning",
      description:
        "Shampoo wash, vacuuming, allergen removal for sofas & chairs.",
      price: "₹849",
      image:
        "https://i.pinimg.com/736x/9c/c5/39/9cc5396b22aa2e7cdaf5856bca24cbc3.jpg",
      rating: 4.8,
    },
    {
      id: 5,
      title: "Bedroom & Living Area Cleaning",
      description:
        "Dusting, mopping, fan cleaning & surface wiping for 2 rooms.",
      price: "₹599",
      image:
        "https://i.pinimg.com/736x/e2/94/42/e29442040aad8872898ca8d7b41e5d41.jpg",
      rating: 4.6,
    },
  ];

  return (
    <div>
      <ScrollToTop />

      <div className="w-full h-20 bg-amber-300 text-3xl font-bold text-gray-800 mb-6 py-6 text-center shadow-sm">
        Home Cleaning Services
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
                    (2.4k reviews)
                  </span>
                </div>

                <div className="flex items-center text-sm text-gray-800 gap-2 mt-2">
                  <span className="font-semibold">{service.price}</span>·
                  <span className="text-gray-500">Estimated Time</span>
                </div>

                <p className="text-green-600 text-xs mt-1">Professional team</p>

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
                  CLEAN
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
