export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h2 className="text-xl font-bold text-white mb-3">
            URBAN SERVES PACE
          </h2>
          <p className="text-sm text-gray-400">
            Your trusted partner for all services.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                About
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
          <ul className="space-y-1 text-sm text-gray-400">
            <li>Email: support@urbanservespace.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Assam, India</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Urban Searves Pace. All rights reserved.
      </div>
    </footer>
  );
}
