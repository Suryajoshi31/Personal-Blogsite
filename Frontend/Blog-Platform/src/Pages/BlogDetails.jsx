import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api";

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/api/posts/${id}`);
        setBlog(res.data.post || res.data);
      } catch (error) {
        console.error("Error fetching blog details:", error);
        // Fallback static data if API is not working or post not found
        setBlog({
          id,
          title: "Sample Blog Post Title",
          description: "This is a sample description for the fallback blog post when API fails.",
          content: "This is the full content of the blog post. In a real scenario, this would be fetched from the backend database.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. Praesent id metus massa, ut blandit odio. Proin quis tortor orci. Etiam at risus et justo dignissim congue. Donec congue lacinia dui, a porttitor lectus condimentum laoreet. Nunc eu ullamcorper orci. Quisque eget odio ac lectus vestibulum faucibus eget in metus. In pellentesque faucibus vestibulum. Nulla at nulla justo, eget luctus tortor.\n\nPhasellus mattis lorem ipsum. Quisque nec erat eget lorem semper eleifend. Quisque lobortis augue nec eros viverra pretium. Curabitur vel turpis ante. Nam gravida neque non eros rhoncus, sed ullamcorper urna tristique.",
          coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200",
          author: { name: "Author Name" },
          category: "Technology",
          createdAt: new Date().toISOString()
        });
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-12 bg-gray-50">
        <div className="text-xl font-semibold text-amber-700 animate-pulse">Loading blog...</div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-12 bg-gray-50">
        <div className="text-xl font-semibold text-red-500">Blog not found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blogs" className="text-amber-600 hover:text-amber-700 font-semibold mb-6 inline-flex items-center gap-2 transition duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Blogs
        </Link>
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {(blog.coverImage || blog.image) && (
            <img src={blog.coverImage || blog.image} alt={blog.title} className="w-full h-[400px] object-cover" />
          )}
          <div className="p-8 sm:p-12">
            <div className="flex items-center justify-between mb-6">
              <span className="bg-amber-100 text-amber-800 text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
                {blog.category || "Uncategorized"}
              </span>
              <span className="text-gray-500 text-sm font-medium">
                {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : (blog.date || "Unknown Date")}
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
              {blog.title}
            </h1>
            
            <div className="flex items-center gap-4 mb-10 pb-10 border-b border-gray-100">
              <div className="h-14 w-14 rounded-full bg-amber-600 flex items-center justify-center text-white font-bold text-2xl shadow-sm">
                {blog.author?.name ? blog.author.name.charAt(0) : (typeof blog.author === 'string' ? blog.author.charAt(0) : "U")}
              </div>
              <div>
                <p className="font-bold text-gray-900 text-lg">{blog.author?.name || (typeof blog.author === 'string' ? blog.author : "Unknown Author")}</p>
                <p className="text-sm text-amber-600 font-medium">Content Creator</p>
              </div>
            </div>
            
            <div className="prose prose-lg prose-amber max-w-none text-gray-700 leading-relaxed">
              {/* Render content, respecting new lines if it's plain text */}
              {blog.content ? (
                <div dangerouslySetInnerHTML={{ __html: blog.content.replace(/\n/g, '<br />') }} />
              ) : (
                <p>{blog.description}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
