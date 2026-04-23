import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { posts } from '../data/posts';

const BlogPage = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(posts.map(p => p.category))];

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) setSearchTerm(search);
    const category = searchParams.get('category');
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">All Articles</h1>
      
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {categories.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-full transition ${
            selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300'
          }`}>{cat}</button>
        ))}
      </div>
      
      <input type="text" placeholder="Search articles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full max-w-md mx-auto block px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 mb-8" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map(post => (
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
      
      {filteredPosts.length === 0 && <p className="text-center text-gray-500 py-12">No articles found. Try a different search!</p>}
    </div>
  );
};

export default BlogPage;