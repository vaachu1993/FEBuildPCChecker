import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/80 border-t border-gray-800 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Platform Description */}
          <div className="md:col-span-1">
            <h3
              className="text-yellow-500 font-bold text-lg mb-3"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              BUILDPCCHECKER
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Advanced PC build validation platform. Check compatibility,
              optimize performance, and build with confidence.
            </p>
          </div>

          {/* Navigation - Platform */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Platform
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/check-build"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  Check Build
                </Link>
              </li>
              <li>
                <Link
                  to="/components"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  Components Database
                </Link>
              </li>
              <li>
                <Link
                  to="/guides"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  Build Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation - Resources */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/api"
                  className="text-gray-400 hover:text-yellow-500 transition-colors text-sm"
                >
                  API Documentation
                </Link>
              </li>
            </ul>
          </div>

          {/* System Secure */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              System Status
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-400 text-sm">
                  All Systems Operational
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <svg
                  className="w-4 h-4 text-yellow-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-gray-400 text-sm">Secure Connection</span>
              </div>
              <div className="text-xs text-gray-500 mt-3">
                Last updated: {new Date().toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {currentYear} BuildPCChecker. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link
              to="/privacy"
              className="text-gray-500 hover:text-yellow-500 transition-colors text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-gray-500 hover:text-yellow-500 transition-colors text-sm"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
