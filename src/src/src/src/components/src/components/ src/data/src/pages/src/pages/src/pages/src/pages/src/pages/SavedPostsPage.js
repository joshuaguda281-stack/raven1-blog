import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

const SavedPostsPage = () => {
  const [savedPosts, setSavedPosts] = useState([]);

  useEffect(() => {
    const savedIds = JSON.parse(localStorage.getItem('savedPosts') || '[]');
    const saved = posts.filter(post => savedIds.includes(post.id));
    setSavedPosts(saved);
  }, []);

  if (savedPosts.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">No saved articles</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Start saving articles to read them later!</p>
        <Link to="/blog" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block">Browse Articles</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Saved Articles</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {savedPosts.map(post => (
          <Link key={post.id} to={`/post/${post.id}`} className="group flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg flex items-center justify-center"><span className="text-2xl">{post.emoji}</span></div>
            <div><h3 className="font-semibold group-hover:text-blue-600">{post.title}</h3><p className="text-sm text-gray-500">{post.author} • {post.readTime} min read</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SavedPostsPage;