import { useEffect, useRef } from 'react';
import { Download, Palette, Code, Sparkles, Headphones } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { icon: Palette, name: '设计', description: 'UI/UX 设计' },
  { icon: Code, name: '开发', description: '前端开发' },
  { icon: Sparkles, name: '品牌', description: '品牌设计' },
  { icon: Headphones, name: '支持', description: '技术支持' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Vertical title animation
      const titleTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.vertical-title',
            { opacity: 0, x: -100, rotate: -90 },
            { opacity: 1, x: 0, rotate: -90, duration: 1, ease: 'expo.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(titleTrigger);

      // Divider line animation
      const lineTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(
            '.divider-line',
            { scaleY: 0 },
            { scaleY: 1, duration: 1.2, ease: 'expo.out', delay: 0.4 }
          );
        },
        once: true,
      });
      triggersRef.current.push(lineTrigger);

      // Subtitle character animation
      const subtitleTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        onEnter: () => {
          gsap.fromTo(
            '.subtitle-char',
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.03,
              ease: 'expo.out',
              delay: 0.6,
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(subtitleTrigger);

      // Bio text animation
      const bioTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 50%',
        onEnter: () => {
          gsap.fromTo(
            '.bio-line',
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: 'smooth',
              delay: 0.8,
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(bioTrigger);

      // CTA button animation
      const ctaTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 40%',
        onEnter: () => {
          gsap.fromTo(
            '.download-btn',
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)', delay: 1.2 }
          );
        },
        once: true,
      });
      triggersRef.current.push(ctaTrigger);

      // Skills animation
      const skillsTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 30%',
        onEnter: () => {
          gsap.fromTo(
            '.skill-item',
            { opacity: 0, x: -30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.4,
              stagger: 0.15,
              ease: 'expo.out',
              delay: 1,
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(skillsTrigger);
    }, sectionRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const subtitle = '炎京 - UI/UX设计师';

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-0 relative">
          {/* Left Column - Sticky */}
          <div ref={leftRef} className="lg:sticky lg:top-32 h-fit mb-12 lg:mb-0">
            {/* Vertical Title */}
            <div className="relative h-[300px] lg:h-[400px]">
              <h2
                className="vertical-title absolute left-0 top-1/2 -translate-y-1/2 text-6xl lg:text-7xl font-bold text-white opacity-0 origin-left whitespace-nowrap"
                style={{
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  transform: 'translateY(-50%) rotate(-90deg)',
                  transformOrigin: 'left center',
                }}
              >
                关于我
              </h2>
            </div>
          </div>

          {/* Divider Line */}
          <div className="hidden lg:block absolute left-[35%] top-0 bottom-0 w-0.5 origin-top">
            <div
              className="divider-line w-full h-full bg-gradient-to-b from-[#ff4c60] to-transparent"
              style={{ transform: 'scaleY(0)', transformOrigin: 'top' }}
            />
          </div>

          {/* Right Column - Content */}
          <div ref={rightRef} className="lg:pl-16 space-y-8">
            {/* Subtitle */}
            <h3 className="text-2xl lg:text-3xl font-bold text-white">
              {subtitle.split('').map((char, index) => (
                <span key={index} className="subtitle-char inline-block opacity-0">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h3>

            {/* Bio Text */}
            <div className="space-y-4 text-[#9c9ca7] leading-relaxed">
              <p className="bio-line opacity-0">
                我从事UI/UX设计已有10多年。我热衷于创造独特的用户体验，
                帮助品牌在数字世界中脱颖而出。
              </p>
              <p className="bio-line opacity-0">
                我的设计理念是简约而不简单。我相信好的设计应该是无形的，
                让用户能够专注于内容本身，而不是被复杂的界面所干扰。
              </p>
              <p className="bio-line opacity-0">
                除了设计工作，我还热衷于分享知识和经验。
                这个博客是我记录设计思考、技术探索和创意灵感的地方。
              </p>
            </div>

            {/* Download Button */}
            <div className="pt-4">
              <button className="download-btn group relative px-8 py-4 border-2 border-[#ff4c60] text-[#ff4c60] rounded-full font-semibold overflow-hidden transition-all duration-500 hover:text-white opacity-0">
                <span className="relative z-10 flex items-center gap-3">
                  下载简历
                  <Download className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-1" />
                </span>
                <span className="absolute inset-0 bg-[#ff4c60] transform -translate-x-full transition-transform duration-500 group-hover:translate-x-0" />
              </button>
            </div>

            {/* Skills */}
            <div className="pt-8">
              <h4 className="text-lg font-semibold text-white mb-6">专业技能</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-item group cursor-pointer opacity-0"
                  >
                    <div className="flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-400 hover:bg-[#302f4e]">
                      <div className="relative p-4 rounded-full bg-[#302f4e] group-hover:bg-[#ff4c60] transition-all duration-400 group-hover:scale-110 group-hover:rotate-[10deg]">
                        <skill.icon className="w-6 h-6 text-[#ff4c60] group-hover:text-white transition-colors duration-400" />
                        {/* Ring effect on hover */}
                        <span className="absolute inset-0 rounded-full border-2 border-[#ff4c60] opacity-0 scale-80 transition-all duration-400 group-hover:opacity-100 group-hover:scale-130" />
                      </div>
                      <div className="text-center">
                        <p className="text-white font-medium">{skill.name}</p>
                        <p className="text-sm text-[#9c9ca7]">{skill.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-[#ff4c60] rounded-full opacity-5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-48 h-48 bg-[#4b4870] rounded-full opacity-10 blur-3xl pointer-events-none" />
    </section>
  );
}
