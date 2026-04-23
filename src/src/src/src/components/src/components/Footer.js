import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div><h3 className="text-xl font-bold mb-4">🦅 Raven1.com</h3><p className="text-gray-400">Your daily source of insights, stories, and ideas.</p></div>
          <div><h4 className="font-semibold mb-4">Quick Links</h4><ul className="space-y-2 text-gray-400"><li><Link to="/" className="hover:text-white">Home</Link></li><li><Link to="/blog" className="hover:text-white">Articles</Link></li><li><Link to="/about" className="hover:text-white">About</Link></li></ul></div>
          <div><h4 className="font-semibold mb-4">Categories</h4><ul className="space-y-2 text-gray-400"><li><a href="/blog?category=tech" className="hover:text-white">Technology</a></li><li><a href="/blog?category=lifestyle" className="hover:text-white">Lifestyle</a></li><li><a href="/blog?category=business" className="hover:text-white">Business</a></li></ul></div>
          <div><h4 className="font-semibold mb-4">Newsletter</h4><p className="text-gray-400 mb-2">Get updates straight to your inbox.</p><form className="flex"><input type="email" placeholder="Your email" className="flex-1 px-3 py-2 rounded-l-lg text-gray-900" /><button className="px-4 py-2 bg-blue-600 rounded-r-lg hover:bg-blue-700">Subscribe</button></form></div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">© 2026 Raven1.com. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;