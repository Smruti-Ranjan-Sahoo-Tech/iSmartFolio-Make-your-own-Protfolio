import React, { useEffect, useState } from "react";
import API from "./api";
import axios from "axios";
import Swal from "sweetalert2";

const Navbar = () => {
  const [isLogin, setIsLogin] = useState(false);

  const onLogout = async () => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, logout",
      cancelButtonText: "Cancel",
    });

    if (confirm.isConfirmed) {
      try {
        await axios.post(`${API}/api/auth/logout`, {}, { withCredentials: true });
        setIsLogin(false);
        
        await Swal.fire("Logged out!", "You have been logged out successfully.", "success");
        window.location.href = "/";
      } catch (error) {
        Swal.fire("Error", "Logout failed. Please try again.", "error");
      }
    }
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const res = await axios.get(`${API}/api/auth/status`, { withCredentials: true });
        setIsLogin(res.data.login);
      } catch (error) {
        console.error("Error checking login status:", error);
        setIsLogin(false);
      }
    };

    checkLoginStatus();
  }, []);

  return (
    <header className="bg-white  dark:bg-gray-900/90 backdrop-blur-md text-black dark:text-white sticky top-0 left-0 w-full z-50 border-b border-gray-200 dark:border-gray-800 shadow-md transition-colors duration-300">
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4 ">
        <a
          href="/"
          className="text-xl font-bold hover:text-gray-700 dark:hover:text-gray-300 transition"
        >
          <span className="text-blue-500 dark:text-red-500">i</span>SmartFolio
        </a>
        <ul className="flex gap-2">
          {!isLogin ? (
            <>
              <li>
                <a
                  href="/login"
                  className="bg-white text-black dark:bg-black dark:text-white px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  Sign In
                </a>
              </li>
              <li>
                <a
                  href="/register"
                  className="bg-black text-white dark:bg-white dark:text-black border border-black dark:border-white px-3 py-1 rounded hover:bg-gray-800 dark:hover:bg-gray-100 transition"
                >
                  Get Started
                </a>
              </li>
            </>
          ) : (
            <div className="flex justify-center items-center gap-2">
              <li>
                <a
                  href="/build"
                  className="bg-white text-black dark:bg-black dark:text-white border border-black dark:border-white px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  Build
                </a>
              </li>
              <li>
                <button
                  onClick={onLogout}
                  className="bg-black text-white dark:bg-white dark:text-black px-3 py-1 rounded hover:bg-gray-800 dark:hover:bg-gray-100 transition"
                >
                  Logout
                </button>
              </li>
            </div>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
