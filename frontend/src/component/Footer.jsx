import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 px-4 py-6 text-center">

      <h2 className="text-xl font-bold text-gray-900">
        Phonol<span className="text-blue-600">.</span>
      </h2>

      <p className="text-xs text-gray-500 mt-2">
        Your trusted destination for smartphones.
      </p>

      <div className="border-t border-gray-100 mt-5 pt-4">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Phonol. All rights reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
