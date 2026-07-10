import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../utils/api";

// ─────────────────────────────────────────────
// Category metadata
// ─────────────────────────────────────────────
const CATEGORIES = [
  {
    slug: "technology",
    name: "Technology",
    icon: "💻",
    tagline: "Innovations shaping tomorrow",
    description:
      "Explore cutting-edge breakthroughs in AI, software, gadgets, cybersecurity, and the future of the digital world.",
    gradient: "from-blue-500 to-cyan-400",
    bgLight: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-700",
    badge: "bg-blue-100 text-blue-700",
    count: 0,
    pattern: "circuit",
  },
  {
    slug: "sports",
    name: "Sports",
    icon: "⚽",
    tagline: "Game-changing stories & highlights",
    description:
      "From football to Formula 1, get the latest scores, match analysis, athlete profiles, and sports science insights.",
    gradient: "from-green-500 to-emerald-400",
    bgLight: "bg-green-50",
    border: "border-green-200",
    text: "text-green-700",
    badge: "bg-green-100 text-green-700",
    count: 0,
    pattern: "dots",
  },
  {
    slug: "health",
    name: "Health",
    icon: "🏥",
    tagline: "Live better, feel stronger",
    description:
      "Discover evidence-based tips on nutrition, mental wellness, fitness routines, medical research, and healthy living.",
    gradient: "from-rose-500 to-pink-400",
    bgLight: "bg-rose-50",
    border: "border-rose-200",
    text: "text-rose-700",
    badge: "bg-rose-100 text-rose-700",
    count: 0,
    pattern: "cross",
  },
  {
    slug: "politics",
    name: "Politics",
    icon: "🏛️",
    tagline: "Informed voices on global affairs",
    description:
      "Stay updated with balanced coverage on elections, policy decisions, geopolitics, governance, and civic society.",
    gradient: "from-violet-500 to-purple-400",
    bgLight: "bg-violet-50",
    border: "border-violet-200",
    text: "text-violet-700",
    badge: "bg-violet-100 text-violet-700",
    count: 0,
    pattern: "grid",
  },
];

// ─────────────────────────────────────────────
// Decorative SVG patterns per category
// ─────────────────────────────────────────────
const Pattern = ({ type }) => {
  if (type === "circuit")
    return (
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circuit" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20h15M25 20h15M20 0v15M20 25v15" stroke="white" strokeWidth="1.5" fill="none" />
            <circle cx="20" cy="20" r="3" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>
    );
  if (type === "dots")
    return (
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="2" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
    );
  if (type === "cross")
    return (
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="cross" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M12 6v12M6 12h12" stroke="white" strokeWidth="1.5" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cross)" />
      </svg>
    );
  return (
    <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill="none" stroke="white" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
};

// ─────────────────────────────────────────────
// Empty state for blog list (future-ready)
// ─────────────────────────────────────────────
const EmptyBlogs = ({ categoryName, color }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center">
    <div className={`w-20 h-20 rounded-full ${color.bgLight} flex items-center justify-center text-4xl mb-5 shadow-inner`}>
      ✍️
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">No blogs yet in {categoryName}</h3>
    <p className="text-gray-500 max-w-sm leading-relaxed">
      We're curating the best content for you. Stay tuned — exciting articles are coming soon!
    </p>
    <Link
      to="/categories"
      className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-700 text-white text-sm font-semibold hover:bg-amber-800 transition-all duration-200 shadow hover:shadow-md"
    >
      ← Browse All Categories
    </Link>
  </div>
);

// ─────────────────────────────────────────────
// Single Category View (when slug is active)
// ─────────────────────────────────────────────
const CategoryView = ({ slug }) => {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return <NotFound />;

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get("/api/posts", { params: { category: cat.name } });
        setBlogs(res.data.posts || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [cat.name]);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className={`relative bg-gradient-to-br ${cat.gradient} text-white overflow-hidden`}>
        <Pattern type={cat.pattern} />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center text-5xl mb-5 shadow-xl">
            {cat.icon}
          </div>
          <span className="text-xs uppercase tracking-widest font-semibold mb-2 bg-white/20 px-3 py-1 rounded-full">
            Category
          </span>
          <h1 className="text-5xl font-extrabold mb-3 drop-shadow-sm">{cat.name}</h1>
          <p className="text-lg font-medium text-white/90 mb-2">{cat.tagline}</p>
          <p className="text-white/75 max-w-xl leading-relaxed text-sm">{cat.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <span className="bg-white/20 px-4 py-1.5 rounded-full text-sm font-semibold">
              {blogs.length} Article{blogs.length !== 1 ? "s" : ""}
            </span>
            <Link
              to="/categories"
              className="bg-white/20 hover:bg-white/30 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 flex items-center gap-1"
            >
              ← All Categories
            </Link>
          </div>
        </div>
      </div>

      {/* Blog List */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-amber-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : blogs.length === 0 ? (
          <EmptyBlogs categoryName={cat.name} color={cat} />
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Latest in <span className={cat.text}>{cat.name}</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <div key={blog.id} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <h3 className="font-bold text-gray-900 mb-2">{blog.title}</h3>
                  <p className="text-gray-500 text-sm">{blog.description}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// 404 fallback
// ─────────────────────────────────────────────
const NotFound = () => (
  <div className="text-center py-32">
    <p className="text-6xl mb-4">😕</p>
    <h2 className="text-2xl font-bold text-gray-800 mb-2">Category not found</h2>
    <Link to="/categories" className="text-amber-700 font-semibold hover:underline">
      ← Back to Categories
    </Link>
  </div>
);

// ─────────────────────────────────────────────
// Stats bar
// ─────────────────────────────────────────────
const StatsBar = () => (
  <div className="bg-amber-50 border-y border-amber-100 py-4 overflow-hidden">
    <div className="max-w-5xl mx-auto px-6 flex flex-wrap justify-center gap-6 text-center">
      {[
        { label: "Categories", value: "4" },
        { label: "Total Articles", value: "0" },
        { label: "Authors", value: "0" },
        { label: "Readers", value: "—" },
      ].map((s) => (
        <div key={s.label} className="flex flex-col items-center min-w-[80px]">
          <span className="text-2xl font-extrabold text-amber-700">{s.value}</span>
          <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">{s.label}</span>
        </div>
      ))}
    </div>
  </div>
);

// ─────────────────────────────────────────────
// All Categories landing page
// ─────────────────────────────────────────────
const AllCategories = () => {
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-amber-700 via-amber-600 to-orange-500 text-white overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
        <div className="absolute bottom-0 left-10 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 blur-2xl" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold bg-white/20 px-3 py-1 rounded-full mb-4">
            Explore Blogs
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow">
            Browse Categories
          </h1>
          <p className="text-white/85 text-lg max-w-2xl mx-auto leading-relaxed">
            Dive into topics that matter to you. From tech innovations to global politics — find stories worth reading.
          </p>
        </div>
      </div>

      <StatsBar />

      {/* Category Cards */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Choose a Topic</h2>
          <p className="text-gray-500 text-base max-w-lg mx-auto">
            Click any category to explore curated articles tailored to your interests.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-7">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.slug}
              id={`cat-card-${cat.slug}`}
              role="button"
              tabIndex={0}
              onClick={() => navigate(`/categories/${cat.slug}`)}
              onKeyDown={(e) => e.key === "Enter" && navigate(`/categories/${cat.slug}`)}
              onMouseEnter={() => setHovered(cat.slug)}
              onMouseLeave={() => setHovered(null)}
              className="group relative bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-2xl cursor-pointer overflow-hidden transition-all duration-400 hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-amber-300"
              style={{ transition: "all 0.35s cubic-bezier(.25,.8,.25,1)" }}
            >
              {/* Gradient top stripe */}
              <div className={`h-2 bg-gradient-to-r ${cat.gradient} group-hover:h-3 transition-all duration-300`} />

              <div className="p-7">
                {/* Icon + Badge row */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {cat.icon}
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${cat.badge} uppercase tracking-wide`}>
                    {cat.count} Articles
                  </span>
                </div>

                {/* Text */}
                <h3 className={`text-2xl font-extrabold text-gray-900 mb-1 group-hover:${cat.text} transition-colors duration-200`}>
                  {cat.name}
                </h3>
                <p className={`text-sm font-semibold mb-3 ${cat.text}`}>{cat.tagline}</p>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{cat.description}</p>

                {/* CTA */}
                <div className="mt-5 flex items-center justify-between">
                  <span className={`text-sm font-bold flex items-center gap-1.5 ${cat.text} group-hover:gap-3 transition-all duration-300`}>
                    Explore
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>

                  {/* Hovered pill */}
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full transition-all duration-300 ${hovered === cat.slug ? `${cat.badge} opacity-100 scale-100` : "opacity-0 scale-75"}`}
                  >
                    View All →
                  </span>
                </div>
              </div>

              {/* Hover shimmer overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none rounded-2xl`} />
            </div>
          ))}
        </div>

        {/* Coming Soon note */}
        <div className="mt-14 bg-white rounded-2xl border border-dashed border-amber-300 p-8 text-center shadow-sm">
          <div className="text-4xl mb-3">🚀</div>
          <h3 className="text-xl font-bold text-gray-800 mb-1">More Categories Coming Soon</h3>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            We're working on expanding our library with Science, Travel, Finance, and more. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Main export — handles both /categories and /categories/:slug
// ─────────────────────────────────────────────
const Categories = () => {
  const { slug } = useParams();

  // Scroll to top on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (slug) return <CategoryView slug={slug} />;
  return <AllCategories />;
};

export default Categories;
