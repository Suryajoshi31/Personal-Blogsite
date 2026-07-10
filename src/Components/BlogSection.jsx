
import { useState, useEffect } from "react";
import BlogCard from "./BlogCard";
import api from "../utils/api";

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLatestBlogs = async () => {
      try {
        const res = await api.get("/api/posts");
        setBlogs((res.data.posts || []).slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLatestBlogs();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      
      <h1 className="text-4xl font-bold text-center mb-12">
        Latest Blogs
      </h1>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              id={blog.id}
              title={blog.title}
              description={blog.description}
              image={blog.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600"}
              author={blog.author?.name || "Anonymous"}
              date={new Date(blog.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            />
          ))}
        </div>
      )}

    </section>
  );
};

export default BlogSection;