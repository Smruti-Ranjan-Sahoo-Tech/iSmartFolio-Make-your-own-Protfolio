import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Activity } from 'react';
import Home from './pages/home.jsx';
import Signup from './pages/signup.jsx';
import Login from './pages/login.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Build from './pages/Build.jsx';
import NotFound from './pages/NotFound.jsx';
import axios from 'axios';
import API from './components/api.js';

const AppLayout = () => {
  const location = useLocation();
  const hideChrome = ['/login', '/signup', '/register'].includes(location.pathname);

  const [isLogin, setIsLogin] = useState(null); // null = not yet fetched

  useEffect(() => {
    const fetchIsLogin = async () => {
      try {
        const res = await axios.get(`${API}/api/auth/status`, { withCredentials: true });
        setIsLogin(res.data.login);
      } catch (err) {
        console.error(err);
        setIsLogin(false);
      }
    };
    fetchIsLogin();
  }, []);

  return (
    <>
      {!hideChrome && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Build Page */}
        <Route
          path="/build"
          element={
            <Activity mode={isLogin === null ? 'hidden' : 'visible'}>
              {isLogin ? <Build /> : <Login />}
            </Activity>
          }
        />

        <Route path="/*" element={<NotFound />} />
      </Routes>

      {!hideChrome && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
};

export default App;
