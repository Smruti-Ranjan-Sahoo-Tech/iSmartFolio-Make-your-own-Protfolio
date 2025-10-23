import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="relative z-0 flex items-center justify-center min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">
      <div className="text-center px-4">
        {/* Main 404 */}
        <h1 className="text-9xl font-extrabold tracking-widest">404</h1>

        {/* Subtitle */}
        <p className="mt-4 text-2xl md:text-3xl font-light">
          Page Not Found
        </p>
        <p className="mt-2 opacity-70">
          The page you’re looking for doesn’t exist.
        </p>

        {/* Back Button */}
        <Link
          to="/"
          className="mt-6 inline-block px-6 py-3 border border-current text-lg font-medium rounded-lg 
          hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
        >
          Go Back Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
