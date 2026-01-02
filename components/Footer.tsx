
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">© 2024 QuickServe Inc. All rights reserved.</p>
        <div className="mt-4 flex justify-center gap-6 text-gray-400">
          <i className="fa-brands fa-twitter cursor-pointer hover:text-indigo-500"></i>
          <i className="fa-brands fa-facebook cursor-pointer hover:text-indigo-500"></i>
          <i className="fa-brands fa-instagram cursor-pointer hover:text-indigo-500"></i>
        </div>
      </div>
    </footer>
  );
};
