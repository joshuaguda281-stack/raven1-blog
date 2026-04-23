import React from 'react';

const AboutPage = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">About Raven1.com</h1>
      <div className="prose prose-lg dark:prose-invert">
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 text-center">We're on a mission to share knowledge, inspire action, and build a community of curious minds.</p>
        <h2>Our Story</h2>
        <p>Raven1.com was founded in 2026 with a simple idea: create a space where ideas flow freely and readers can find genuine, valuable content without the noise.</p>
        <h2>What We Believe</h2>
        <ul><li><strong>Quality over quantity</strong> — Every article is carefully crafted</li><li><strong>Authenticity matters</strong> — Real voices, real stories</li><li><strong>Community first</strong> — Our readers make us who we are</li></ul>
        <h2>Contact Us</h2>
        <p>Have questions or want to contribute? Reach out to us at <strong>hello@raven1.com</strong></p>
      </div>
    </div>
  );
};

export default AboutPage;