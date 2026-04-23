import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { posts } from '../data/posts';
import { BookmarkIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid';

const PostPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const found = posts.find(p => p.id === id);
    setPost(found);
    const savedPosts = JSON.parse(localStorage.getItem('savedPosts') || '[]');
    setSaved(savedPosts.includes(id));
  }, [id]);

  const toggleSave = () => {
    const savedPosts = JSON.parse(localStorage.getItem('savedPosts') || '[]');
    let newSaved;
    if (saved) {
      newSaved = savedPosts.filter(pid => pid !== id);
    } else {
      newSaved = [...savedPosts, id];
    }
    localStorage.setItem('savedPosts', JSON.stringify(newSaved));
    setSaved(!saved);
  };

  if (!post) {
    return <div className="text-center py-20"><h2 className="text-2xl font-bold">Loading...</h2></div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex justify-between items-start mb-4">
        <span className="text-sm text-blue-600 dark:text-blue-400">{post.category}</span>
        <button onClick={toggleSave} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition">
          {saved ? <BookmarkSolidIcon className="h-6 w-6 text-blue-600" /> : <BookmarkIcon className="h-6 w-6" />}
        </button>
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
      
      <div className="flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400 mb-8">
        <span>By {post.author}</span>
        <span>{post.date}</span>
        <span>{post.readTime} min read</span>
      </div>
      
      <div className="h-64 md:h-96 bg-gradient-to-r from-blue-400 to-purple-400 rounded-xl flex items-center justify-center mb-8">
        <span className="text-8xl md:text-9xl">{post.emoji}</span>
      </div>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
      
      <div className="mt-8 pt-8 border-t">
        <div className="flex flex-wrap gap-2">
          {post.tags.map(tag => <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">#{tag}</span>)}
        </div>
      </div>
      
      <Link to="/blog" className="text-blue-600 hover:underline mt-8 inline-block">← Back to articles</Link>
    </div>
  );
};

export default PostPage;