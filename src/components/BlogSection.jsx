import React from "react";
import { ArrowRight, Calendar } from "lucide-react";
import "../styles/blog.css";

import Blog1 from "../assets/img/blog/1.jpg";
import Blog2 from "../assets/img/blog/2.jpg";
import Blog3 from "../assets/img/blog/3.jpg";
import Author from "../assets/img/author.jpg";

const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      img: Blog1,
      title: "Vogue Shopping Weekend 2021.",
      desc: "Sed pretium, ligula sollicitudin laoreet viverra, tortor libero sodales leo, eget blandit nunc tortor...",
      date: "19 Nov 2021",
      author: "Sara Taylor",
      authorImg: Author,
    },
    {
      id: 2,
      img: Blog2,
      title: "Vogue Shopping Weekend 2021.",
      desc: "Sed pretium, ligula sollicitudin laoreet viverra, tortor libero sodales leo, eget blandit nunc tortor...",
      date: "22 Nov 2021",
      author: "Michael Lee",
      authorImg: Author,
    },
    {
      id: 3,
      img: Blog3,
      title: "Vogue Shopping Weekend 2021.",
      desc: "Sed pretium, ligula sollicitudin laoreet viverra, tortor libero sodales leo, eget blandit nunc tortor...",
      date: "25 Nov 2021",
      author: "Emma Watson",
      authorImg: Author,
    },
  ];

  return (
    <section className="blog-section">
      {/* Header */}
      <div className="blog-header">
        <h2>Latest Blog & News</h2>
        <button className="view-all-btn">
          View All <ArrowRight size={18} />
        </button>
      </div>

      {/* Blog Cards */}
      <div className="blog-cards">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">
            {/* Top Image */}
            <div
              className="blog-img"
              style={{ backgroundImage: `url(${blog.img})` }}
            ></div>

            {/* Bottom Content */}
            <div className="blog-content">
              {/* Date Badge */}
              <div className="date-badge">
                <Calendar size={14} /> {blog.date}
              </div>

              {/* Title */}
              <h3>{blog.title}</h3>
              <p>{blog.desc}</p>

              {/* Author & Arrow */}
              <div className="blog-footer">
                <div className="author">
                  <img src={blog.authorImg} alt={blog.author} />
                  <span>{blog.author}</span>
                </div>
                <ArrowRight size={20} className="arrow-icon" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
