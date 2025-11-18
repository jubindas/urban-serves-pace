import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function TopContactBar() {
  return (
    <div className="hidden sm:block w-full bg-linear-to-r from-orange-600 to-green-500  text-white border-b border-orange-400">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3 text-base">
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-8 items-center text-white">
          <p className="flex items-center gap-2">
            <MapPin size={20} /> Guwahati - 780001
          </p>

          <Link
            to="/contact"
            className="flex items-center gap-2 hover:text-yellow-700 transition"
          >
            <Mail size={20} /> support@example.com
          </Link>

          <p className="flex items-center gap-2">
            <Phone size={20} /> +91 9878909876
          </p>
        </div>

        <div className="flex items-center gap-5 text-white">
          <Link to="#" className="hover:text-yellow-700 transition">
            <Facebook size={20} />
          </Link>

          <Link to="#" className="hover:text-yellow-700 transition">
            <Twitter size={20} />
          </Link>

          <Link to="#" className="hover:text-yellow-700 transition">
            <Instagram size={20} />
          </Link>

          <Link to="#" className="hover:text-yellow-700 transition">
            <Youtube size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
