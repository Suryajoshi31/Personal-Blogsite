import Hero from "../Components/Hero";
import AboutSection from "../Components/AboutSection";
import BlogSection from "../Components/BlogSection";
import Contact from "./Contact";

const Home = () => {
  return (
    <div>
      <Hero/>
      <AboutSection/>
      <BlogSection/>
      <Contact/>
    </div>
  );
};

export default Home;