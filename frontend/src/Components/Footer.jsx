import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white text-black mt-16 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 ">
        
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-2xl font-bold text-black mb-4 block">
            Blog<span className="text-amber-400">Site</span>
          </Link>
          <p className="text-black text-sm leading-relaxed mb-6">
            Your daily dose of the best articles, tutorials, and insights. We bring you the stories that matter most in the world of technology and design.
          </p>
          
          {/* Social Icons */}
          <div className="flex gap-6">
            <a href="#" className="w-8 h-8 rounded-full bg-amber-800 flex items-center justify-center hover:bg-amber-600 transition duration-300">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-amber-800 flex items-center justify-center hover:bg-amber-600 transition duration-300">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-amber-800 flex items-center justify-center hover:bg-amber-600 transition duration-300">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="text-black hover:text-amber-700 transition duration-200 text-sm">Home</Link></li>
            <li><Link to="/blogs" className="text-black hover:text-amber-700 transition duration-200 text-sm">Blogs</Link></li>
            <li><Link to="/categories" className="text-black hover:text-amber-700 transition duration-200 text-sm">Categories</Link></li>
            <li><Link to="/contact" className="text-black hover:text-amber-700 transition duration-200 text-sm">Contact Us</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Categories</h3>
          <ul className="space-y-2">
            <li><Link to="/categories" className="text-black hover:text-amber-600 transition duration-200 text-sm">Technology</Link></li>
            <li><Link to="/categories" className="text-black hover:text-amber-700 transition duration-200 text-sm">Sports</Link></li>
            <li><Link to="/categories" className="text-black hover:text-amber-700 transition duration-200 text-sm">Politics</Link></li>
            <li><Link to="/categories" className="text-black hover:text-amber-700 transition duration-200 text-sm">Health</Link></li>
          </ul>
        </div>

         <div>
          <h3 className="text-lg font-semibold text-black mb-4">Connect</h3>
          <ul className="space-y-2">
            <li><Link to="https://www.facebook.com/herowalasurya.bhai/" className="text-black hover:text-amber-600 transition duration-200 text-sm">Facebook</Link></li>
            <li><Link to="https://www.instagram.com/surya_joshi25/?hl=en" className="text-black hover:text-amber-700 transition duration-200 text-sm">Instagram</Link></li>
            <li><Link to="https://www.linkedin.com/in/surya-joshi-b279b8283/" className="text-black hover:text-amber-700 transition duration-200 text-sm">Linkedin</Link></li>
            <li><Link to="https://www.linkedin.com/in/surya-joshi-b279b8283/" className="text-black hover:text-amber-700 transition duration-200 text-sm">Youtube</Link></li>
          </ul>
        </div>

       

      </div>

      {/* Copyright & Legal */}
      <div className="mt-12 pt-8 border-t border-amber-800 text-center flex flex-col items-center gap-2">
        <p className="text-black text-sm">
          &copy; {new Date().getFullYear()} BlogSite. All rights reserved.
        </p>
        <div className="flex gap-4 text-sm font-normal ">
          <Link to="/privacy-policy" className="hover:text-amber-700 transition duration-200">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms" className="hover:text-amber-700 transition duration-200">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
