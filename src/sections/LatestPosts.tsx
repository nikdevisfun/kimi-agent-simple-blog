import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const posts = [
  {
    id: 1,
    title: '2023年每个设计师都必须遵循的10个移动应用设计趋势',
    category: '设计',
    date: '2023年1月1日',
    image: '/article-4.jpg',
  },
  {
    id: 2,
    title: '设计师应该学习编程的10个理由',
    category: '创意',
    date: '2023年1月1日',
    image: '/article-5.jpg',
  },
  {
    id: 3,
    title: '设计专业的每个学生都应该知道的7个设计原则',
    category: '文章',
    date: '2023年1月1日',
    image: '/article-6.jpg',
  },
  {
    id: 4,
    title: '如何在创意工作中保持灵感和动力',
    category: '创意',
    date: '2023年1月1日',
    image: '/article-7.jpg',
  },
];

export default function LatestPosts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      const titleTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.latest-title',
            { opacity: 0, y: -50 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(titleTrigger);

      // Timeline track animation
      const trackTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(
            '.timeline-track',
            { x: -100, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.2 }
          );
        },
        once: true,
      });
      triggersRef.current.push(trackTrigger);

      // Cards animation
      posts.forEach((_, index) => {
        const cardTrigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 60%',
          onEnter: () => {
            gsap.fromTo(
              `.timeline-card-${index}`,
              { opacity: 0, scale: 0.8 },
              {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)',
                delay: 0.4 + index * 0.15,
              }
            );
          },
          once: true,
        });
        triggersRef.current.push(cardTrigger);
      });

      // Progress bar animation
      const progressTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 50%',
        onEnter: () => {
          gsap.fromTo(
            '.progress-bar',
            { width: '0%' },
            { width: '100%', duration: 1.5, ease: 'expo.out', delay: 0.6 }
          );
        },
        once: true,
      });
      triggersRef.current.push(progressTrigger);
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  // Handle scroll progress
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const progress = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
      setScrollProgress(progress);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 420;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="latest"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="section-padding">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="latest-title text-4xl md:text-5xl font-bold text-white mb-4 opacity-0">
              最新文章
            </h2>
            <p className="text-[#9c9ca7] max-w-xl">
              探索最新的设计趋势、技术见解和创意灵感
            </p>
          </div>
          <div className="flex items-center gap-4 mt-6 md:mt-0">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-[#4b4870] text-[#9c9ca7] hover:border-[#ff4c60] hover:text-[#ff4c60] transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-[#4b4870] text-[#9c9ca7] hover:border-[#ff4c60] hover:text-[#ff4c60] transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Timeline Progress */}
        <div className="relative h-1 bg-[#4b4870] rounded-full mb-8 overflow-hidden">
          <div
            className="progress-bar absolute left-0 top-0 h-full bg-[#ff4c60] rounded-full"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="timeline-track flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {posts.map((post, index) => (
            <article
              key={post.id}
              className={`timeline-card-${index} flex-shrink-0 w-[350px] md:w-[400px] snap-start opacity-0`}
            >
              <div className="group relative bg-[#302f4e] rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-3 cursor-pointer h-full">
                {/* Thumbnail */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#302f4e] via-transparent to-transparent opacity-60" />
                  
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 px-4 py-1.5 bg-[#ff4c60] text-white text-sm font-medium rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-[#9c9ca7] text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white leading-snug mb-4 line-clamp-2 group-hover:text-[#ff4c60] transition-colors duration-300">
                    {post.title}
                  </h3>

                  {/* Read More */}
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-[#ff4c60] font-medium text-sm group/link"
                  >
                    阅读更多
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-2" />
                  </a>
                </div>

                {/* Timeline Connector */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#ff4c60] rounded-full border-4 border-[#353353]" />
              </div>
            </article>
          ))}
        </div>

        {/* Timeline Flow Animation */}
        <div className="relative h-0.5 mt-4 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, #ff4c60 0%, #4b4870 50%, #ff4c60 100%)',
              backgroundSize: '200% 100%',
              animation: 'timeline-flow 3s linear infinite',
            }}
          />
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#4b4870] rounded-full opacity-10 blur-3xl pointer-events-none" />

      <style>{`
        @keyframes timeline-flow {
          0% { background-position: 100% 0; }
          100% { background-position: -100% 0; }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
