import React, { useEffect, useState } from 'react';
import API from '../api';
import axios from 'axios';

const Theme = () => {
  const [theme, setTheme] = useState('');
  
  const fetchTheme = async () => {
    try {
      const res = await axios.get(`${API}/api/theme/show`, { withCredentials: true });
      const currentTheme = res.data?.data?.theme;

      if (currentTheme) {
        setTheme(currentTheme);
      } else {
        changeTheme('theme1');
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTheme();
  }, []);

  // Update theme immediately
  const changeTheme = async (newTheme) => {
    try {
      setTheme(newTheme); // update UI instantly
      await axios.post(
        `${API}/api/theme/add`,
        { theme: newTheme },
        { withCredentials: true }
      );
      console.log('Theme updated:', newTheme);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-x-4">
      {/* {['theme1', 'theme2', 'theme3'].map((t) => ( */}
      {['theme1'].map((t) => (
        <button
          key={t}
          onClick={() => changeTheme(t)}
          disabled={theme === t} 
          className={`px-4 py-2 rounded ${
            theme === t
              ? 'bg-black text-white cursor-not-allowed'
              : 'bg-gray-200 text-black hover:bg-gray-300'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
};

export default Theme;
