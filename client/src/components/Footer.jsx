import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import axios from "axios";
import API from "./api";

const Footer = () => {
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const res = await axios.get(`${API}/api/auth/status`, {
          withCredentials: true,
        });
        setIsLogin(res.data.login);
      } catch (error) {
        console.error("Error checking login status:", error);
        setIsLogin(false);
      }
    };

    checkLoginStatus();
  }, []);

  return (
    <footer className="bg-white dark:bg-black border-t dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Logo + Tagline */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold">
              i
            </div>
            <span className="font-semibold text-gray-900 dark:text-gray-100">
              iSmartFolio
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Build and showcase your professional portfolio with ease.
          </p>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Product
          </h4>
          <ul className="space-y-1 text-sm">
            {isLogin ? (
              <li>
                <Link
                  className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                  to="/build"
                >
                  Build
                </Link>
              </li>
            ) : (
              <>
                <li>
                  <Link
                    className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                    to="/login"
                  >
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link
                    className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                    to="/register"
                  >
                    Get Started
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Connect with Me
          </h4>
          <div className="flex gap-4 text-xl">
            <a
              href="https://www.linkedin.com/in/smruti-ranjan-sahood20040711/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Smruti-Ranjan-Sahoo-Tech"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.instagram.com/rajaismart?igsh=eWkwb2Q0Z3czM25v"
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-pink-500 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between">
          <span>© {new Date().getFullYear()} iSmartFolio</span>
          <div className="flex gap-4">
            <span className="hover:text-black dark:hover:text-white cursor-pointer">
              Terms
            </span>
            <span className="hover:text-black dark:hover:text-white cursor-pointer">
              Privacy
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
