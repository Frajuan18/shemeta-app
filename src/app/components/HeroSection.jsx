// components/HeroSection.jsx
"use client";

import { useState, useEffect } from 'react';

// --- CSS Keyframes Definitions ---
const FANCY_BACKGROUND_STYLES = `
  /* Main gradient animation */
  @keyframes gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  /* Floating animation for particles */
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-25px) rotate(100deg); }
    66% { transform: translateY(15px) rotate(260deg); }
  }

  /* Text shimmer effect - Optimized for Dark BG */
  @keyframes shimmer {
    0% { background-position: -500px 0; }
    100% { background-position: 500px 0; }
  }

  /* 3D rotate animation */
  @keyframes rotate3D {
    0% { transform: perspective(1000px) rotateY(0deg) rotateX(0deg); }
    25% { transform: perspective(1000px) rotateY(3deg) rotateX(1deg); }
    50% { transform: perspective(1000px) rotateY(0deg) rotateX(0deg); }
    75% { transform: perspective(1000px) rotateY(-3deg) rotateX(-1deg); }
    100% { transform: perspective(1000px) rotateY(0deg) rotateX(0deg); }
  }

  /* Holographic effect */
  @keyframes hologram {
    0% { background-position: 0% 50%; filter: hue-rotate(0deg); }
    50% { background-position: 100% 50%; filter: hue-rotate(180deg); }
    100% { background-position: 0% 50%; filter: hue-rotate(360deg); }
  }

  /* Morphing blob animation */
  @keyframes morph {
    0% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    33% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
    66% { border-radius: 70% 30% 50% 50% / 30% 70% 50% 70%; }
    100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  }
`;

export default function HeroSection() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
    
    // Inject the CSS keyframes
    const style = document.createElement('style');
    style.textContent = FANCY_BACKGROUND_STYLES;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Generate floating particles (same logic)
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 20,
    duration: Math.random() * 10 + 10
  }));

  // --- Components ---

  // Gradient Text Component (Optimized)
  const GradientText = ({ children, className = "" }) => (
    <span 
      className={`inline-block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent ${className}`}
      style={
        isMounted 
          ? { 
              backgroundSize: '300% 300%', 
              animation: 'gradient 8s ease infinite, shimmer 3s ease-in-out infinite',
              backgroundImage: 'linear-gradient(90deg, #1f2937, #06b6d4, #a855f7, #ec4899, #06b6d4, #1f2937)',
              lineHeight: '0.9'
            }
          : { backgroundSize: '300% 300%' }
      }
    >
      {children}
    </span>
  );

  // Luxury Badge Component (Simplified and Dark Mode styled)
  const LuxuryBadge = () => (
    <div className="relative inline-block mb-12 transform hover:scale-105 transition-transform duration-500">
      <div className="relative px-6 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg shadow-purple-500/10 overflow-hidden group">
        
        {/* Animated Border Glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
        <div className="absolute inset-[1px] rounded-full bg-gray-950"></div>
        
        {/* Content */}
        <div className="relative flex items-center gap-3 z-10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold tracking-wider bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              ✨ PREMIUM COLLECTION LAUNCHED
            </span>
          </div>
          <div className="w-4 h-4 text-cyan-400 animate-spin" 
               style={{ animationDuration: '3s' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section 
      // Reduced margin-top and set background to a consistent dark gray
      className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen flex items-center bg-gray-950" 
    >
      
      {/* 1. ADVANCED BACKGROUND LAYERS */}
      <div className="absolute inset-0 -z-10 bg-gray-950">
        
        {/* Subtle Aqua Shades on Sides */}
        {/* Left Shade */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cyan-900/40 to-transparent blur-3xl opacity-50"></div>
        {/* Right Shade */}
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-cyan-900/40 to-transparent blur-3xl opacity-50"></div>


        {/* Animated holographic overlay (Very subtle) */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: `linear-gradient(45deg, 
              rgba(34, 211, 238, 0.05) 0%, 
              rgba(168, 85, 247, 0.05) 25%, 
              rgba(236, 72, 153, 0.05) 50%, 
              rgba(34, 211, 238, 0.05) 75%)`,
            backgroundSize: '400% 400%',
            animation: 'hologram 20s linear infinite'
          }}
        ></div>

        {/* Morphing blobs (Controlled by morph keyframes) */}
        <div 
          className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl"
          style={isMounted ? { animation: 'morph 20s ease-in-out infinite', filter: 'blur(120px)' } : {}}
        ></div>
        <div 
          className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-gradient-to-r from-pink-500/20 to-cyan-500/20 blur-3xl"
          style={isMounted ? { animation: 'morph 25s ease-in-out infinite reverse', filter: 'blur(100px)' } : {}}
        ></div>

        {/* Perspective Grid pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: 'perspective(600px) rotateX(70deg)',
            transformOrigin: 'center top'
          }}
        ></div>

        {/* Floating particles (Scattered) */}
        {isMounted && particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-r from-cyan-400/50 to-purple-400/50"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
              filter: 'blur(0.5px)'
            }}
          />
        ))}
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="text-center">
          
          {/* Luxury Badge (Centered and styled) */}
          <LuxuryBadge />

          {/* Main Heading with 3D effect */}
          <div 
            className="mb-12 transform-gpu"
            style={isMounted ? { animation: 'rotate3D 25s ease-in-out infinite' } : {}}
          >
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black mb-8 leading-none tracking-tighter">
              <span className="block text-white/90 drop-shadow-lg">
                Welcome to
              </span>
              <GradientText className="text-[7.5rem] md:text-[8.5rem] lg:text-[9.5rem] drop-shadow-xl font-extrabold">
                Storefront
              </GradientText>
            </h1>
          </div>

          {/* Subtitle - No neon flicker animation, general text colors */}
          <p className="text-xl md:text-2xl text-white/80 mb-16 max-w-4xl mx-auto leading-relaxed font-light">
            Discover{' '}
            <span className="font-bold text-cyan-300">
              curated collections
            </span>{' '}
            and experience{' '}
            <span className="font-bold text-purple-300">
              seamless shopping
            </span>{' '}
            like never before. Elevate your style with our{' '}
            <span className="font-bold text-pink-300">
              premium products
            </span>.
          </p>

          {/* Luxury CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
            {/* Primary Button */}
            <button className="group relative w-full sm:w-auto bg-gray-900 border border-transparent hover:border-cyan-400/50 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/30">
              {/* Animated border */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-[gradient_4s_linear_infinite]"></div>
              
              {/* Main content */}
              <div className="relative z-10 flex items-center justify-center gap-3 bg-gray-950 rounded-xl px-8 py-3.5">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent tracking-widest">
                  EXPLORE COLLECTION
                </span>
              </div>
            </button>

            {/* Secondary Button */}
            <button className="group relative w-full sm:w-auto border-2 border-cyan-400/30 text-cyan-300 px-10 py-5 rounded-xl font-semibold text-lg hover:border-cyan-300 hover:bg-cyan-400/10 transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm">
              <span className="flex items-center gap-3 justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                WATCH DEMO
              </span>
            </button>
          </div>

          {/* Luxury Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { number: "10K+", label: "Elite Customers", color: "from-cyan-400 to-cyan-600" },
              { number: "500+", label: "Luxury Products", color: "from-purple-400 to-purple-600" },
              { number: "24/7", label: "VIP Support", color: "from-pink-400 to-pink-600" }
            ].map((stat, index) => (
              <div 
                key={index}
                className="relative p-6 rounded-2xl transition-all duration-300 group cursor-pointer border border-white/5 hover:border-purple-400/30 hover:bg-white/5 backdrop-blur-sm"
              >
                {/* Number */}
                <div className={`text-4xl font-black mb-1 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300`}>
                  {stat.number}
                </div>
                {/* Label */}
                <div className="text-white/60 font-medium tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Removed: Luxury Scroll Indicator */}
    </section>
  );
}