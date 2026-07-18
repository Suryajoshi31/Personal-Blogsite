import React from 'react';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  const features = [
    {
      title: "Diverse Perspectives",
      description: "Explore a wide range of topics—from cutting-edge technology to lifestyle, health, and politics. There's a story here for everyone.",
      icon: "🌍",
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "Curated Knowledge",
      description: "We believe in quality over quantity. Discover insightful articles, in-depth tutorials, and thought-provoking essays written by passionate experts.",
      icon: "💡",
      color: "from-amber-500 to-orange-400"
    },
    {
      title: "Vibrant Community",
      description: "Don't just read—engage! Join a growing community of thinkers. Save your favorite posts, leave comments, and connect with writers.",
      icon: "🤝",
      color: "from-violet-500 to-purple-400"
    },
    {
      title: "Seamless Experience",
      description: "Enjoy a distraction-free, lightning-fast reading environment designed beautifully for all devices, whether you're at your desk or on the go.",
      icon: "⚡",
      color: "from-emerald-500 to-teal-400"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-600 uppercase mb-3">About BlogSite</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            A Hub for Ideas, Knowledge, and Inspiration
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            BlogSite is more than just a publishing platform. It's a space where curious minds meet to share perspectives, learn new skills, and discuss the ideas that shape our world. Whether you're here to write your first article or find your next favorite read, you've found the right place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl shadow-md mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
         
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
