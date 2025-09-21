'use client';
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-10">
      <img src="/home.jpg" alt="Home Banner" className="w-middle h-80 object-cover mb-6" />
      <h1 className="text-4xl font-bold text-gray-800">Welcome to Online Mobile Market</h1>
      <p className="text-gray-600 mt-4 max-w-xl mx-auto">
        Explore a wide range of smartphones at unbeatable prices. Shop from top brands with fast delivery and secure checkout.
      </p>
    </div>
  );
};

export default HomePage;
