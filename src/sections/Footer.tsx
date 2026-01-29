import { useEffect, useRef } from 'react';
import { ArrowUp, Twitter, Instagram, Dribbble, Github, Linkedin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { name: '首页', href: '#hero' },
  { name: '关于', href: '#about' },
  { name: '博客', href: '#featured' },
  { name: '联系', href: '#footer' },
];

const legalLinks = [
  { name: '隐私政策', href: '#' },
  { name: 'Cookie政策', href: '#' },
  { name: '条款与条件', href: '#' },
];

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Dribbble, href: '#', label: 'Dribbble' },
  { icon: Github, href: '#', label: 'Github' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Footer background animation
      const bgTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 90%',
        onEnter: () => {
          gsap.fromTo(
            '.footer-bg',
            { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
            {
              clipPath: 'polygon(0 5%, 100% 0%, 100% 100%, 0 100%)',
              duration: 0.8,
              ease: 'expo.out',
            }
          );
        },
        once: true,
      });
      triggersRef.current.push(bgTrigger);

      // Logo animation
      const logoTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            '.footer-logo',
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out', delay: 0.2 }
          );
        },
        once: true,
      });
      triggersRef.current.push(logoTrigger);

      // Description animation
      const descTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(
            '.footer-desc',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'smooth', delay: 0.4 }
          );
        },
        once: true,
      });
      triggersRef.current.push(descTrigger);

      // QR Code animation
      const qrTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(
            '.qr-code',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)', delay: 0.6 }
          );
        },
        once: true,
      });
      triggersRef.current.push(qrTrigger);

      // Navigation title animation
      const navTitleTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 65%',
        onEnter: () => {
          gsap.fromTo(
            '.nav-title',
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out', delay: 0.3 }
          );
        },
        once: true,
      });
      triggersRef.current.push(navTitleTrigger);

      // Navigation links animation
      navLinks.forEach((_, index) => {
        const linkTrigger = ScrollTrigger.create({
          trigger: footerRef.current,
          start: 'top 60%',
          onEnter: () => {
            gsap.fromTo(
              `.nav-link-${index}`,
              { opacity: 0, y: 15 },
              {
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: 'smooth',
                delay: 0.4 + index * 0.08,
              }
            );
          },
          once: true,
        });
        triggersRef.current.push(linkTrigger);
      });

      // Legal title animation
      const legalTitleTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 55%',
        onEnter: () => {
          gsap.fromTo(
            '.legal-title',
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.5, ease: 'expo.out', delay: 0.5 }
          );
        },
        once: true,
      });
      triggersRef.current.push(legalTitleTrigger);

      // Legal links animation
      legalLinks.forEach((_, index) => {
        const linkTrigger = ScrollTrigger.create({
          trigger: footerRef.current,
          start: 'top 50%',
          onEnter: () => {
            gsap.fromTo(
              `.legal-link-${index}`,
              { opacity: 0, y: 15 },
              {
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: 'smooth',
                delay: 0.6 + index * 0.08,
              }
            );
          },
          once: true,
        });
        triggersRef.current.push(linkTrigger);
      });

      // Back to top button animation
      const backToTopTrigger = ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 40%',
        onEnter: () => {
          gsap.fromTo(
            '.back-to-top',
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)', delay: 1 }
          );
        },
        once: true,
      });
      triggersRef.current.push(backToTopTrigger);
    }, footerRef);

    return () => {
      triggersRef.current.forEach((trigger) => trigger.kill());
      triggersRef.current = [];
      ctx.revert();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative pt-32 pb-8 overflow-hidden"
    >
      {/* Background with diagonal clip */}
      <div
        className="footer-bg absolute inset-0 bg-[#302f4e]"
        style={{
          clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
        }}
      />

      {/* Floating Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="footer-decoration-1 absolute -top-20 -right-20 w-80 h-80 border border-[#ff4c60]/10 rounded-full"
          style={{
            animation: 'float-slow 20s ease-in-out infinite',
          }}
        />
        <div
          className="footer-decoration-2 absolute -bottom-40 -left-40 w-[500px] h-[500px] border border-[#4b4870]/20 rounded-full"
          style={{
            animation: 'float-slow 25s ease-in-out infinite reverse',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 mb-16">
          {/* About Column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="footer-logo inline-block text-3xl font-bold text-white font-['Poppins'] mb-6 opacity-0"
            >
              博客
            </a>

            {/* Description */}
            <p className="footer-desc text-[#9c9ca7] mb-8 leading-relaxed opacity-0">
              关注微信公众号，第一时间获取最新文章更新。
              与我一起探索设计的无限可能。
            </p>

            {/* QR Code Placeholder */}
            <div className="qr-code w-32 h-32 bg-white rounded-xl p-2 opacity-0 hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-gradient-to-br from-[#353353] to-[#4b4870] rounded-lg flex items-center justify-center">
                <div className="grid grid-cols-5 gap-1 p-2">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-sm ${
                        Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 text-[#9c9ca7] hover:text-[#ff4c60] transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:-translate-y-5">
            <h4 className="nav-title text-lg font-bold text-white mb-6 opacity-0">
              导航
            </h4>
            <ul className="space-y-4">
              {navLinks.map((link, index) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className={`nav-link-${index} group flex items-center text-[#9c9ca7] hover:text-white transition-all duration-300 hover:translate-x-2 opacity-0`}
                  >
                    <span className="w-0 h-0.5 bg-[#ff4c60] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:-translate-y-10">
            <h4 className="legal-title text-lg font-bold text-white mb-6 opacity-0">
              法律信息
            </h4>
            <ul className="space-y-4">
              {legalLinks.map((link, index) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`legal-link-${index} group flex items-center text-[#9c9ca7] hover:text-white transition-all duration-300 hover:translate-x-2 opacity-0`}
                  >
                    <span className="w-0 h-0.5 bg-[#ff4c60] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="relative pt-8 border-t border-[#4b4870]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#9c9ca7] text-sm">
              © 2023 博客. 保留所有权利。
            </p>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="back-to-top group w-12 h-12 bg-[#ff4c60] rounded-full flex items-center justify-center transition-all duration-400 hover:-translate-y-2 hover:scale-110 opacity-0"
              style={{
                boxShadow: '0 10px 30px rgba(255, 76, 96, 0.3)',
              }}
            >
              <ArrowUp className="w-5 h-5 text-white transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -30px) rotate(5deg); }
          50% { transform: translate(-20px, 20px) rotate(-5deg); }
          75% { transform: translate(20px, 30px) rotate(3deg); }
        }
      `}</style>
    </footer>
  );
}
