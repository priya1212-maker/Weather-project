// Footer.js - Footer component
import React from 'react';
import { FiGithub, FiMail, FiExternalLink } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-dark-card border-t border-gray-200 dark:border-slate-600 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
              Weather Dashboard
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Get accurate weather information for any city in the world. Built with React and Tailwind CSS.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-smooth flex items-center space-x-2"
                >
                  <FiExternalLink className="w-4 h-4" />
                  <span>Weather Alerts</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-smooth flex items-center space-x-2"
                >
                  <FiExternalLink className="w-4 h-4" />
                  <span>Settings</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-smooth flex items-center space-x-2"
                >
                  <FiExternalLink className="w-4 h-4" />
                  <span>About Us</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
              Contact
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Have feedback or suggestions?
            </p>
            <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-smooth">
              <FiMail className="w-4 h-4" />
              <span className="text-sm">Contact Us</span>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 dark:border-slate-600 my-8"></div>

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © {currentYear} Weather Dashboard. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-smooth"
              title="Visit GitHub"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-smooth"
              title="Send email"
            >
              <FiMail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
