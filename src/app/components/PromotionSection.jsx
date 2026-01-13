// components/PromotionSection.jsx
"use client";

import { useState, useEffect } from 'react';

export default function PromotionSection() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  // Mock promotion data (Colors updated for dark theme)
  const promotions = [
    {
      id: 1,
      title: "Flash Sale",
      description: "Up to 50% off on electronics",
      discount: "50% OFF",
      code: "FLASH50",
      expiresIn: "6 hours",
      bgColor: "bg-red-900/40", // Dark red background
      borderColor: "border-red-700",
      textColor: "text-red-400", // Bright red text
      badge: "🔥 Hot Deal"
    },
    {
      id: 2,
      title: "Free Shipping",
      description: "On all orders over $50",
      discount: "FREE SHIPPING",
      code: "FREESHIP",
      expiresIn: "2 days",
      bgColor: "bg-cyan-900/40", // Dark cyan background
      borderColor: "border-cyan-700",
      textColor: "text-cyan-400", // Bright cyan text
      badge: "🚚 Shipping"
    },
    {
      id: 3,
      title: "Seasonal Sale",
      description: "Winter collection - 30% off",
      discount: "30% OFF",
      code: "WINTER30",
      expiresIn: "3 days",
      bgColor: "bg-green-900/40", // Dark green background
      borderColor: "border-green-700",
      textColor: "text-green-400", // Bright green text
      badge: "❄️ Seasonal"
    },
    {
      id: 4,
      title: "Bundle Offer",
      description: "Buy 2 get 1 free on accessories",
      discount: "BUY 2 GET 1",
      code: "BUNDLE123",
      expiresIn: "1 week",
      bgColor: "bg-purple-900/40", // Dark purple background
      borderColor: "border-purple-700",
      textColor: "text-purple-400", // Bright purple text
      badge: "📦 Bundle"
    }
  ];

  // Countdown timer (optional enhancement)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    // You could add a toast notification here
    alert(`Coupon code "${code}" copied to clipboard!`);
  };

  return (
    // Dark background
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          {/* Gradient Header */}
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
            Limited Time Offers ⚡
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Don't miss out on these exclusive deals. Shop now and save big!
          </p>
          
          {/* Countdown Timer */}
          <div className="mt-8 inline-flex items-center gap-4 bg-gray-900 px-8 py-4 rounded-xl shadow-2xl border border-cyan-800/50">
            <span className="text-sm font-medium text-cyan-400 uppercase tracking-widest">Offer ends in:</span>
            <div className="flex items-center gap-3">
              {/* Hours */}
              <div className="text-center">
                <div className="bg-purple-600 text-white px-4 py-2 rounded-lg text-2xl font-extrabold shadow-md">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </div>
                <span className="text-xs text-gray-500 mt-1 block">HRS</span>
              </div>
              <span className="text-purple-400 text-2xl font-extrabold">:</span>
              
              {/* Minutes */}
              <div className="text-center">
                <div className="bg-cyan-600 text-white px-4 py-2 rounded-lg text-2xl font-extrabold shadow-md">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </div>
                <span className="text-xs text-gray-500 mt-1 block">MIN</span>
              </div>
              <span className="text-cyan-400 text-2xl font-extrabold">:</span>
              
              {/* Seconds */}
              <div className="text-center">
                <div className="bg-purple-600 text-white px-4 py-2 rounded-lg text-2xl font-extrabold shadow-md animate-pulse">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </div>
                <span className="text-xs text-gray-500 mt-1 block">SEC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {promotions.map((promo) => (
            <div
              key={promo.id}
              // Dark card background with vibrant border
              className={`bg-gray-900 ${promo.borderColor} border-2 rounded-xl p-6 shadow-2xl hover:shadow-cyan-900/50 transition-all duration-300 transform hover:-translate-y-1`}
            >
              
              {/* Badge & Expiration */}
              <div className="flex justify-between items-start mb-4">
                {/* Badge with dark background and vibrant text */}
                <span className={`${promo.textColor} text-xs font-bold px-3 py-1 rounded-full bg-gray-800 border ${promo.borderColor}`}>
                  {promo.badge}
                </span>
                <span className="text-xs text-gray-500">Ends in {promo.expiresIn}</span>
              </div>

              {/* Discount (The main highlight) */}
              <div className={`${promo.textColor} text-3xl font-extrabold mb-3`}>
                {promo.discount}
              </div>

              {/* Title & Description */}
              <h3 className="font-bold text-white text-lg mb-2">
                {promo.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {promo.description}
              </p>

              {/* Coupon Code */}
              <div className="mb-6">
                <p className="text-xs text-gray-500 mb-2">Use code:</p>
                <div className="flex items-center gap-2">
                  <code className="bg-gray-800 px-3 py-2 rounded-lg border border-gray-700 text-sm font-mono font-bold flex-1 text-cyan-400">
                    {promo.code}
                  </code>
                  <button
                    onClick={() => copyToClipboard(promo.code)}
                    // Copy button styled for dark theme with cyan hover
                    className="bg-gray-700 text-gray-300 p-2 rounded-lg hover:bg-cyan-600 hover:text-white transition-colors"
                    title="Copy code"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* CTA Button (Full Gradient) */}
              <button className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 text-white py-3 rounded-lg font-bold hover:from-cyan-500 hover:to-purple-500 transition-all duration-200 shadow-lg shadow-cyan-900/50">
                Shop Now
              </button>
            </div>
          ))}
        </div>

        {/* Additional Banner (Updated with dark/vibrant colors) */}
        <div className="mt-12 bg-gray-900 rounded-2xl p-10 text-center border border-purple-800 shadow-2xl shadow-purple-900/50">
          <h3 className="text-3xl font-extrabold text-white mb-3">New Customer Special!</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Get an additional 15% off your first order. Sign up now and start saving!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Primary CTA */}
            <button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-cyan-400 hover:to-purple-500 transition-colors shadow-lg shadow-purple-900/40">
              Create Account
            </button>
            {/* Secondary CTA */}
            <button className="border-2 border-cyan-500 text-cyan-400 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-500 hover:text-white transition-colors">
              Learn More
            </button>
          </div>
        </div>

        {/* Trust Badges (Updated colors) */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm font-medium">Free Returns</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-sm font-medium">Secure Payment</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="text-sm font-medium">Fast Delivery</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium">24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}