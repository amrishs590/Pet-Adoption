import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { PawPrint } from "lucide-react";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { Services } from "./pages/Services";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";

function App() {
  return (
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
          {/* Main Header */}
          <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-8">
                  <Link to="/" className="flex items-center gap-2">
                    <PawPrint className="h-8 w-8 text-rose-600" />
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      PawFinder
                    </span>
                  </Link>
                  <nav className="hidden md:flex items-center gap-6">
                    <Link
                      to="/"
                      className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      Home
                    </Link>
                    <Link
                      to="/shop"
                      className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      Shop
                    </Link>
                    <Link
                      to="/services"
                      className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      Services
                    </Link>
                    <Link
                      to="/about"
                      className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      About
                    </Link>
                    <Link
                      to="/contact"
                      className="text-gray-700 dark:text-gray-200 hover:text-rose-600 dark:hover:text-rose-400"
                    >
                      Contact
                    </Link>
                  </nav>
                </div>
              </div>
            </div>
          </header>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>

          {/* Footer */}
          <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <PawPrint className="h-8 w-8 text-rose-500" />
                    <span className="text-2xl font-bold">PawFinder</span>
                  </div>
                  <p className="text-gray-400">
                    Finding forever homes for our furry friends.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        to="/about"
                        className="text-gray-400 hover:text-white"
                      >
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services"
                        className="text-gray-400 hover:text-white"
                      >
                        Services
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/shop"
                        className="text-gray-400 hover:text-white"
                      >
                        Shop
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/contact"
                        className="text-gray-400 hover:text-white"
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Services</h3>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        to="/services"
                        className="text-gray-400 hover:text-white"
                      >
                        Pet Adoption
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services"
                        className="text-gray-400 hover:text-white"
                      >
                        Pet Grooming
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services"
                        className="text-gray-400 hover:text-white"
                      >
                        Pet Training
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/services"
                        className="text-gray-400 hover:text-white"
                      >
                        Veterinary Care
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                <p>&copy; 2024 PawFinder. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
  );
}

export default App;
