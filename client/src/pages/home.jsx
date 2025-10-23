import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaBolt,
  FaMobileAlt,
  FaMousePointer,
  FaPalette,
  FaPlayCircle,
  FaCheckCircle,
  FaUserPlus,
} from "react-icons/fa";
import API from "../components/api";
import axios from "axios";
import { motion } from "framer-motion";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};
const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};
const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

// Hero Illustration
const HeroIllustration = () => (
  <motion.div
    variants={fadeInRight}
    initial="hidden"
    animate="visible"
    transition={{ duration: 0.8 }}
    className="w-full flex flex-col-reverse lg:flex-row-reverse gap-4"
  >
    <div className="flex flex-col gap-3 lg:w-1/3">
      <motion.div whileHover={{ scale: 1.03 }} className="h-28 rounded-xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-3"></motion.div>
      <motion.div whileHover={{ scale: 1.03 }} className="h-28 rounded-xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-3"></motion.div>
      <motion.div whileHover={{ scale: 1.03 }} className="h-28 rounded-xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-3 hidden md:block"></motion.div>
    </div>

    <motion.div whileHover={{ scale: 1.02 }} className="flex-1 rounded-2xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-4">
      <div className="h-56 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-800 p-4"></div>
      <div className="mt-4 flex items-center gap-2">
        <FaPlayCircle className="text-black dark:text-white animate-pulse" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Live preview
        </span>
      </div>
    </motion.div>
  </motion.div>
);

// Demo Card
const DemoCard = ({ accent }) => (
  <motion.div
    variants={fadeInUp}
    whileHover={{ scale: 1.05, rotate: 1 }}
    transition={{ type: "spring", stiffness: 200 }}
    className="rounded-2xl bg-white dark:bg-black shadow-md ring-1 ring-gray-200 dark:ring-gray-800 overflow-hidden"
  >
    <div className={`h-2 ${accent}`}></div>
    <div className="p-4">
      <div className="h-28 rounded-lg bg-gray-100 dark:bg-gray-900 mb-3"></div>
      <div className="h-3 w-2/3 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
      <div className="h-3 w-1/2 bg-gray-100 dark:bg-gray-700 rounded"></div>
    </div>
  </motion.div>
);

// Feature
const Feature = ({ icon: Icon, title, desc }) => (
  <motion.div
    variants={fadeInUp}
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 150 }}
    className="rounded-2xl bg-white dark:bg-black shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 p-6"
  >
    <div className="h-12 w-12 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center mb-4">
      <Icon />
    </div>
    <h3 className="text-lg font-semibold text-black dark:text-white mb-1">{title}</h3>
    <p className="text-sm text-gray-700 dark:text-gray-300">{desc}</p>
  </motion.div>
);

// Step
const Step = ({ number, title, desc }) => (
  <motion.div
    variants={fadeInUp}
    whileHover={{ scale: 1.03 }}
    className="flex items-start gap-4"
  >
    <div className="h-10 w-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-semibold">
      {number}
    </div>
    <div>
      <h4 className="font-semibold text-black dark:text-white">{title}</h4>
      <p className="text-sm text-gray-700 dark:text-gray-300">{desc}</p>
    </div>
  </motion.div>
);

const Home = () => {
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 pt-8">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 flex flex-col md:flex-row items-center gap-10">
        <motion.div
          variants={fadeInLeft}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col gap-6"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold">
              i
            </div>
            <div className="text-xl sm:text-2xl font-bold text-black dark:text-white">
              iSmartFolio
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black dark:text-white tracking-tight">
            Create your professional portfolio in minutes
          </h1>
          <p className="text-gray-700 dark:text-gray-300 max-w-prose">
            No coding required. Choose a template, customize, and publish instantly.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              to={isLogin ? "/build" : "/register"}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-900 dark:hover:bg-gray-100 transition-colors"
            >
              <FaUserPlus /> Get Started
            </Link>
            {!isLogin ? (
              <Link
                to="/login"
                className="inline-flex items-center px-5 py-3 rounded-lg bg-white text-black dark:bg-black dark:text-white font-medium ring-1 ring-black dark:ring-white hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
              >
                Sign In
              </Link>
            ) : (
              <Link
                to="/build"
                className="inline-flex items-center px-5 py-3 rounded-lg bg-white text-black dark:bg-black dark:text-white font-medium ring-1 ring-black dark:ring-white hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
              >
                Lets Build
              </Link>
            )}
          </motion.div>
        </motion.div>

        <div className="w-full md:w-1/2">
          <HeroIllustration />
        </div>
      </div>

      {/* Features Section */}
      <section className="bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <Feature icon={FaPalette} title="Template Library" desc="Choose from a variety of professional templates." />
          <Feature icon={FaMousePointer} title="Drag & Drop Editor" desc="Easily customize layouts and content." />
          <Feature icon={FaBolt} title="One-Click Publish" desc="Deploy your portfolio instantly to the web." />
          <Feature icon={FaMobileAlt} title="Responsive by Default" desc="Looks great on phones, tablets, and desktops." />
        </motion.div>
      </section>

      {/* How it Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-black dark:text-white mb-6">
          How it Works
        </h2>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <Step number={1} title="Sign Up" desc="Enter your details and create your account." />
          <Step number={2} title="Choose Template" desc="Select a template that fits your style." />
          <Step number={3} title="Customize & Publish" desc="Edit content and make your portfolio live." />
        </motion.div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-black dark:bg-white transition-colors duration-300">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white dark:text-black mb-4">
            Start building your portfolio today!
          </h3>
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black dark:bg-black dark:text-white font-semibold hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
            >
              <FaCheckCircle /> Get Started Free
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
