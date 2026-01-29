import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import FeaturedPosts from './sections/FeaturedPosts';
import LatestPosts from './sections/LatestPosts';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    // Handle resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#353353] overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Featured Posts Section */}
        <FeaturedPosts />

        {/* Latest Posts Section */}
        <LatestPosts />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Background Gradient Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, rgba(255, 76, 96, 0.03) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(75, 72, 112, 0.05) 0%, transparent 50%)
          `,
        }}
      />
    </div>
  );
}

export default App;
