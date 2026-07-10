import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BlogCard from "../Components/BlogCard";
import api from "../utils/api";

const CATEGORIES = ["All", "Technology", "Lifestyle", "Travel", "Health", "Sports", "Politics"];

// ─────────────────────────────────────────────
// Fallback static blogs (shown if API has 0 posts)
// ─────────────────────────────────────────────
const STATIC_BLOGS = [
  {
    id: 101,
    title: "Introduction to React",
    description: "Learn the fundamentals of React and how to build modern, scalable web applications with ease.",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
    author: { name: "Surya Joshi" },
    category: "Technology",
    createdAt: "2026-06-23T00:00:00Z",
  },
  {
    id: 102,
    title: "Getting Started with Node.js",
    description: "Understand Node.js basics and create powerful backend applications that scale effortlessly.",
    coverImage: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600",
    author: { name: "Surya Joshi" },
    category: "Technology",
    createdAt: "2026-06-22T00:00:00Z",
  },
  {
    id: 103,
    title: "Healthy Living in the Digital Age",
    description: "Discover practical tips for maintaining a healthy lifestyle while staying connected in a hyper-digital world.",
    coverImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600",
    author: { name: "Jane Smith" },
    category: "Health",
    createdAt: "2026-06-21T00:00:00Z",
  },
  {
    id: 104,
    title: "Top 10 Travel Destinations in 2026",
    description: "Explore the most breathtaking and culturally rich travel destinations you should visit this year.",
    coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
    author: { name: "Alex Turner" },
    category: "Travel",
    createdAt: "2026-06-20T00:00:00Z",
  },
  {
    id: 105,
    title: "The Future of AI in Sports Analytics",
    description: "How artificial intelligence is revolutionizing game strategy, player performance tracking, and fan experience.",
    coverImage: "https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=600",
    author: { name: "Mike Johnson" },
    category: "Sports",
    createdAt: "2026-06-19T00:00:00Z",
  },
  {
    id: 106,
    title: "Understanding Modern Political Landscapes",
    description: "A balanced exploration of how digital media, social movements, and global events are reshaping politics.",
    coverImage: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=600",
    author: { name: "Sarah Lee" },
    category: "Politics",
    createdAt: "2026-06-18T00:00:00Z",
  },
];

const Blogs = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchInput, setSearchInput] = useState("");

  // ── Fetch posts ──
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (activeCategory !== "All") params.category = activeCategory;
        if (search) params.search = search;

        const res = await api.get("/api/posts", { params });
        const apiPosts = res.data.posts || [];
        // If no posts from API yet, show static placeholder blogs
        setPosts(apiPosts.length > 0 ? apiPosts : STATIC_BLOGS);
      } catch {
        // Fallback to static blogs if API is down
        setPosts(STATIC_BLOGS);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [activeCategory, search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
    setActiveCategory("All");
  };

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    setSearch("");
    setSearchInput("");
  };

  // Client-side filter for static blogs (since no backend for those)
  const displayed = posts.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = !search || 
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Hero Header ── */}
      <div className="relative bg-gradient-to-br from-amber-700 via-amber-600 to-orange-500 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-56 h-56 bg-white/10 rounded-full translate-y-1/2 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold bg-white/20 px-3 py-1 rounded-full mb-4">
            Explore & Learn
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow">
            All Blogs
          </h1>
          <p className="text-white/85 text-lg max-w-xl mx-auto leading-relaxed">
            Discover insightful articles on technology, health, travel, and more — written by passionate creators.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="mt-8 max-w-xl mx-auto flex gap-2">
            <div className="flex-1 relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search blogs..."
                className="w-full pl-12 pr-4 py-3.5 bg-white/15 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 bg-white text-amber-700 font-bold rounded-xl hover:bg-amber-50 transition-colors shadow-md cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* ── Category Pills ── */}
      <div className="sticky top-20 z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-amber-700 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-amber-50 hover:text-amber-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Result count + search info */}
        <div className="flex items-center justify-between mb-8">
          <div>
            {search ? (
              <p className="text-gray-600">
                Showing results for{" "}
                <span className="font-bold text-amber-700">"{search}"</span>
              </p>
            ) : (
              <p className="text-gray-600">
                <span className="font-bold text-gray-900">{displayed.length}</span>{" "}
                {activeCategory !== "All" ? `${activeCategory} ` : ""}
                article{displayed.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>
          {(search || activeCategory !== "All") && (
            <button
              onClick={() => { setSearch(""); setSearchInput(""); setActiveCategory("All"); }}
              className="text-sm text-gray-500 hover:text-red-500 font-medium flex items-center gap-1 transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear filters
            </button>
          )}
        </div>

        {/* Blog grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse border border-gray-100">
                <div className="h-52 bg-gray-200" />
                <div className="p-6 space-y-3">
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                  <div className="h-5 bg-gray-200 rounded w-4/5" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                </div>
              </div>
            ))}
          </div>
        ) : displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No blogs found</h3>
            <p className="text-gray-500 max-w-sm">Try a different search term or browse another category.</p>
            <button
              onClick={() => { setSearch(""); setSearchInput(""); setActiveCategory("All"); }}
              className="mt-6 px-6 py-2.5 bg-amber-700 text-white font-semibold rounded-xl hover:bg-amber-800 transition-colors cursor-pointer"
            >
              View All Blogs
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayed.map((blog) => (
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

        {/* Write CTA */}
        {!loading && (
          <div className="mt-16 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-10 text-center">
            <div className="text-4xl mb-3">✍️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Share Your Story</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              Have something valuable to share? Write and publish your blog post in minutes.
            </p>
            <Link
              to="/profile"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-700 hover:bg-amber-800 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
              Start Writing
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;