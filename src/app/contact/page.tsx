'use client';
import React from 'react';

const ContactPage = () => {
  return (
    <div className="text-center py-10">
      <img src="/contact.jpg" alt="Contact Banner" className="w-middle h-80 object-cover mb-6" />
      <h1 className="text-4xl font-bold text-gray-800">Contact Us</h1>
      <p className="text-gray-600 mt-4 max-w-xl mx-auto px-4">
        Have questions or need support? Reach out to us at support@onlinemobilemarket.com or call us at +123-456-7890. 
        We're available Monday to Friday, 9 AM to 6 PM.
      </p>
    </div>
  );
};

export default ContactPage;
