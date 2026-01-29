import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Animated background gradient
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const points = [
      { x: 0.2, y: 0.3, vx: 0.0003, vy: 0.0002 },
      { x: 0.8, y: 0.2, vx: -0.0002, vy: 0.0003 },
      { x: 0.3, y: 0.7, vx: 0.0002, vy: -0.0003 },
      { x: 0.7, y: 0.8, vx: -0.0003, vy: -0.0002 },
    ];

    const animate = () => {
      time += 0.01;

      // Update point positions
      points.forEach((point) => {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < 0.1 || point.x > 0.9) point.vx *= -1;
        if (point.y < 0.1 || point.y > 0.9) point.vy *= -1;
      });

      // Create gradient
      const gradient = ctx.createRadialGradient(
        canvas.width * points[0].x,
        canvas.height * points[0].y,
        0,
        canvas.width * 0.5,
        canvas.height * 0.5,
        canvas.width * 0.8
      );

      gradient.addColorStop(0, 'rgba(255, 76, 96, 0.15)');
      gradient.addColorStop(0.3, 'rgba(75, 72, 112, 0.2)');
      gradient.addColorStop(0.6, 'rgba(53, 51, 83, 0.8)');
      gradient.addColorStop(1, 'rgba(48, 47, 78, 1)');

      ctx.fillStyle = '#353353';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add subtle noise
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 8;
        data[i] = Math.min(255, Math.max(0, data[i] + noise));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
      }
      ctx.putImageData(imageData, 0, 0);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // GSAP animations
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);

    const ctx = gsap.context(() => {
      // Content animations
      gsap.fromTo(
        '.greeting',
        { opacity: 0, width: 0 },
        { opacity: 1, width: 'auto', duration: 0.8, delay: 0.5, ease: 'steps(12)' }
      );

      gsap.fromTo(
        '.name-char',
        { opacity: 0, rotateX: 90 },
        {
          opacity: 1,
          rotateX: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.8,
          ease: 'expo.out',
        }
      );

      gsap.fromTo(
        '.title-text',
        { opacity: 0, x: -50, filter: 'blur(10px)' },
        { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.7, delay: 1.4, ease: 'expo.out' }
      );

      gsap.fromTo(
        '.location-text',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, delay: 1.7, ease: 'expo.out' }
      );

      gsap.fromTo(
        '.cta-button',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 2, ease: 'elastic.out(1, 0.5)' }
      );

      // Image animation
      gsap.fromTo(
        '.hero-image',
        { opacity: 0, y: 50, clipPath: 'inset(100% 0 0 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.2,
          delay: 0.6,
          ease: 'expo.out',
        }
      );
    }, heroRef);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${scrollY * -0.3}px)`;
      }
      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${scrollY * -0.15}px) scale(${1 - scrollY * 0.0002})`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nameChars = '炎京'.split('');

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 1s ease' }}
      />

      {/* Diagonal Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(105deg, rgba(53, 51, 83, 0.95) 55%, transparent 55%)',
        }}
      />

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border border-[#4b4870] rounded-full opacity-30 animate-float" />
        <div className="absolute top-40 left-1/4 w-3 h-3 bg-[#ff4c60] rounded-full opacity-50 animate-float animation-delay-200" />
        <div className="absolute bottom-40 left-20 w-8 h-8 border-2 border-[#ff4c60] rotate-45 opacity-20 animate-float animation-delay-400" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-white rounded-full opacity-30 animate-float animation-delay-300" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full section-padding py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-6">
            {/* Greeting */}
            <div className="overflow-hidden">
              <span className="greeting inline-block text-[#9c9ca7] text-lg font-medium opacity-0">
                你好，我是
              </span>
            </div>

            {/* Name */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight" style={{ perspective: '1000px' }}>
              {nameChars.map((char, index) => (
                <span
                  key={index}
                  className="name-char inline-block opacity-0"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {char}
                </span>
              ))}
            </h1>

            {/* Title */}
            <div className="overflow-hidden">
              <p className="title-text text-2xl md:text-3xl text-[#ff4c60] font-semibold opacity-0">
                UI/UX设计师
              </p>
            </div>

            {/* Location */}
            <div className="overflow-hidden">
              <p className="location-text text-[#9c9ca7] text-lg opacity-0">
                居住在中国上海
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-6">
              <button
                className="cta-button btn-primary flex items-center gap-3 group opacity-0"
                onClick={() => {
                  document.querySelector('#featured')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                查看我的作品
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
              </button>
            </div>
          </div>

          {/* Right Content - Portrait Image */}
          <div
            ref={imageRef}
            className="relative hidden lg:flex justify-center items-center"
          >
            <div className="hero-image relative" style={{ perspective: '1000px' }}>
              {/* Image Container with 3D effect */}
              <div
                className="relative w-[350px] h-[450px] xl:w-[400px] xl:h-[520px] rounded-2xl overflow-hidden shadow-2xl transition-all duration-600 hover:scale-[1.02]"
                style={{
                  transformStyle: 'preserve-3d',
                  boxShadow: '0 40px 80px rgba(0, 0, 0, 0.4), 0 0 60px rgba(255, 76, 96, 0.1)',
                }}
              >
                <img
                  src="/hero-portrait.jpg"
                  alt="Portrait"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#353353]/50 via-transparent to-transparent" />
              </div>

              {/* Decorative Ring */}
              <div
                className="absolute -inset-4 border-2 border-[#4b4870] rounded-2xl opacity-30 pointer-events-none"
                style={{ transform: 'translateZ(-20px)' }}
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-[#ff4c60] text-white px-6 py-3 rounded-full font-semibold shadow-lg animate-float">
                10+ 年经验
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#353353] to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
