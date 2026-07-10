import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const BlogCard = ({ id, title, description, image, author, date }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    // Check if this blog is saved
    const saved = JSON.parse(localStorage.getItem("savedBlogs")) || [];
    if (saved.some(blog => blog.id === id)) {
      setIsSaved(true);
    }
    
    // Check if liked
    const liked = JSON.parse(localStorage.getItem("likedBlogs")) || [];
    if (liked.includes(id)) {
      setIsLiked(true);
    }
  }, [id]);

  const toggleSave = (e) => {
    e.preventDefault();
    let saved = JSON.parse(localStorage.getItem("savedBlogs")) || [];
    
    if (isSaved) {
      saved = saved.filter(blog => blog.id !== id);
    } else {
      saved.push({ id, title, description, image, author, date });
    }
    
    localStorage.setItem("savedBlogs", JSON.stringify(saved));
    setIsSaved(!isSaved);
    window.dispatchEvent(new Event("savedBlogsUpdated"));
  };

  const toggleLike = (e) => {
    e.preventDefault();
    let liked = JSON.parse(localStorage.getItem("likedBlogs")) || [];
    
    if (isLiked) {
      liked = liked.filter(blogId => blogId !== id);
    } else {
      liked.push(id);
    }
    
    localStorage.setItem("likedBlogs", JSON.stringify(liked));
    setIsLiked(!isLiked);
  };

  return (
    <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full hover:-translate-y-1 relative">
      
      {/* Blog Image */}
      <div className="overflow-hidden h-52 relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Floating Icons overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={toggleLike}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors ${isLiked ? 'bg-red-50 text-red-500' : 'bg-white/90 text-gray-400 hover:text-red-500 hover:bg-white'}`}
            title={isLiked ? "Unlike" : "Like"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth={isLiked ? 0 : 2}>
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </button>
          
          <button 
            onClick={toggleSave}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors ${isSaved ? 'bg-amber-50 text-amber-600' : 'bg-white/90 text-gray-400 hover:text-amber-600 hover:bg-white'}`}
            title={isSaved ? "Remove from saved" : "Save to profile"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth={isSaved ? 0 : 2}>
              <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        
        <div className="flex justify-between items-center text-xs font-semibold text-amber-600 mb-3 tracking-wide uppercase">
          <span>{author}</span>
          <span>{date}</span>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-700 transition-colors duration-200 line-clamp-2">
          {title}
        </h2>

        <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed flex-grow">
          {description}
        </p>

        <Link to={`/blogs/${id}`} className="self-start text-amber-700 font-semibold flex items-center gap-2 group/btn hover:text-amber-800 transition duration-200 cursor-pointer">
          Read More
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
        
      </div>
    </div>
  );
};

export default BlogCard;