import { useEffect, useRef } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const posts = [
  {
    id: 1,
    title: '2023年每个设计师都必须遵循的10个移动应用设计趋势',
    category: '设计',
    date: '2023年1月1日',
    image: '/article-1.jpg',
  },
  {
    id: 2,
    title: '设计师应该学习编程的10个理由',
    category: '创意',
    date: '2023年1月1日',
    image: '/article-2.jpg',
  },
  {
    id: 3,
    title: '设计专业的每个学生都应该知道的7个设计原则',
    category: '文章',
    date: '2023年1月1日',
    image: '/article-3.jpg',
  },
];

export default function FeaturedPosts() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      const titleTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.section-title',
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 0.8, ease: 'expo.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(titleTrigger);

      // View all link animation
      const linkTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(
            '.view-all-link',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out', delay: 0.4 }
          );
        },
        once: true,
      });
      triggersRef.current.push(linkTrigger);

      // Cards animation with 3D flip
      posts.forEach((_, index) => {
        const cardTrigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 60%',
          onEnter: () => {
            gsap.fromTo(
              `.post-card-${index}`,
              { opacity: 0, rotateX: 45, y: 100 },
              {
                opacity: 1,
                rotateX: 0,
                y: 0,
                duration: 0.8,
                ease: 'expo.out',
                delay: 0.2 + index * 0.15,
              }
            );
          },
          once: true,
        });
        triggersRef.current.push(cardTrigger);
      });
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="section-padding">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <h2 className="section-title text-4xl md:text-5xl font-bold text-white mb-4 md:mb-0">
            精选文章
          </h2>
          <a
            href="#"
            className="view-all-link group flex items-center gap-2 text-[#ff4c60] font-medium hover:gap-4 transition-all duration-300 opacity-0"
          >
            查看所有文章
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
          </a>
        </div>

        {/* Posts Grid - Masonry Style */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          style={{ perspective: '1500px' }}
        >
          {posts.map((post, index) => (
            <article
              key={post.id}
              className={`post-card-${index} group relative opacity-0`}
              style={{
                transformStyle: 'preserve-3d',
                transform: index === 1 ? 'translateY(60px)' : index === 2 ? 'translateY(30px)' : 'none',
              }}
            >
              <div
                className="card-3d-inner relative bg-[#302f4e] rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer"
                style={{
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                }}
              >
                {/* Thumbnail */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#302f4e] via-transparent to-transparent opacity-60" />
                  
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 px-4 py-1.5 bg-[#ff4c60] text-white text-sm font-medium rounded-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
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
                  <h3 className="text-xl font-bold text-white leading-snug mb-4 line-clamp-2 group-hover:text-[#ff4c60] transition-colors duration-300">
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

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(255,76,96,0.1)]" />
                </div>
              </div>

              {/* 3D Shadow */}
              <div
                className="absolute -bottom-4 left-4 right-4 h-8 bg-black/20 blur-xl rounded-full transition-all duration-500 group-hover:blur-2xl group-hover:bg-black/30"
                style={{ transform: 'translateZ(-30px)' }}
              />
            </article>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#ff4c60] rounded-full opacity-5 blur-3xl pointer-events-none" />
    </section>
  );
}
