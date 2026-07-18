import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Hero = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative bg-white overflow-hidden min-h-[85vh] flex items-center">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-amber-100 to-amber-300 opacity-30 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute top-20 right-0 w-72 h-72 bg-amber-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 py-16 text-center relative z-10">

        {/* Badge */}
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-sm font-semibold tracking-wide shadow-sm">
          Welcome to the future of reading
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight">
          Discover, Learn &amp; Share <br className="hidden md:block" />Through
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-800"> Blogs</span>
        </h1>

        {/* Description */}
        <p className="mt-8 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Welcome to our blog platform, where ideas, knowledge, and creativity
          come together. Explore articles on technology, programming, lifestyle, and more.
          Join a community passionate about learning.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
          <button
            id="hero-explore-btn"
            onClick={() => navigate("/blogs")}
            className="bg-gradient-to-r from-amber-700 to-amber-600 text-white px-8 py-3.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
          >
            Explore Blogs
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>

          <button
            id="hero-write-btn"
            onClick={() => navigate(isAuthenticated ? "/profile" : "/signup")}
            className="bg-white border-2 border-amber-200 text-amber-800 px-8 py-3.5 rounded-full font-semibold hover:bg-amber-50 hover:border-amber-300 transition-all duration-300 cursor-pointer"
          >
            {isAuthenticated ? "Start Writing" : "Join & Write"}
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            Free to read
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-blue-500 rounded-full" />
            New articles daily
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-amber-500 rounded-full" />
            Publish your stories
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;