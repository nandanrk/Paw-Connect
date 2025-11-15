import React from 'react';
import './Blog.css';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Tips for First-Time Pet Owners",
      excerpt: "Adopting your first pet is an exciting journey. Here are essential tips to help you prepare for your new furry friend...",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400",
      date: "November 1, 2025",
      author: "Sarah Johnson"
    },
    {
      id: 2,
      title: "Understanding Pet Adoption Process",
      excerpt: "Learn about the steps involved in adopting a pet and what to expect during the application process...",
      image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400",
      date: "October 28, 2025",
      author: "Michael Chen"
    },
    {
      id: 3,
      title: "The Benefits of Adopting Senior Pets",
      excerpt: "Senior pets make wonderful companions. Discover why adopting an older pet might be the perfect choice for you...",
      image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400",
      date: "October 25, 2025",
      author: "Emily Davis"
    },
    {
      id: 4,
      title: "Preparing Your Home for a New Pet",
      excerpt: "Make your home pet-friendly with these essential preparations before bringing your new companion home...",
      image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
      date: "October 22, 2025",
      author: "David Wilson"
    },
    {
      id: 5,
      title: "Common Health Issues in Rescued Pets",
      excerpt: "Understanding common health concerns in rescued animals and how to address them with proper care...",
      image: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400",
      date: "October 18, 2025",
      author: "Dr. Lisa Anderson"
    },
    {
      id: 6,
      title: "Building Trust with Your Adopted Pet",
      excerpt: "Patience and understanding are key to building a strong bond with your newly adopted pet...",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400",
      date: "October 15, 2025",
      author: "Robert Martinez"
    }
  ];

  return (
    <div className="blog">
      <div className="container">
        <h1 className="page-title">Pet Adoption Blog</h1>
        <p className="page-subtitle">
          Helpful tips, guides, and stories from our pet adoption community
        </p>

        <div className="grid grid-3">
          {blogPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <span>By {post.author}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#" className="read-more">Read More →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
