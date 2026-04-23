import React from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

const HomePage = () => {
  const featuredPosts = posts.slice(0, 3);
  
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Raven1.com</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Your daily source of insights, stories, and ideas</p>
          <Link to="/blog" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">Start Reading</Link>
        </div>
      </section>
      
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map(post => (
            <Link key={post.id} to={`/post/${post.id}`} className="group">
              <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center">
                  <span className="text-6xl">{post.emoji}</span>
                </div>
                <div className="p-6">
                  <div className="text-sm text-blue-600 dark:text-blue-400 mb-2">{post.category}</div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600">{post.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{post.author}</span>
                    <span>{post.readTime} min read</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      
      <section className="bg-gray-50 dark:bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Get the latest posts delivered right to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 border rounded-lg dark:bg-gray-900 dark:border-gray-700" required />
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;