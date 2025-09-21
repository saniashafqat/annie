'use client';
import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center py-10">
      <img src="/about.jpg" alt="About Banner" className="w-middle h-80 object-cover mb-6" />
      <h1 className="text-4xl font-bold text-gray-800">About Online Mobile Market</h1>
      <p className="text-gray-600 mt-4 max-w-xl mx-auto px-4">
        Online Mobile Market is a leading platform dedicated to providing the latest mobile devices at competitive prices. 
        Established with the vision of making smartphones accessible to everyone, our mission is to deliver quality products, 
        genuine warranties, and exceptional customer service. Whether you're a tech enthusiast or a casual user, we’ve got the right phone for you.
      </p>
    </div>
  );
};

export default AboutPage;
