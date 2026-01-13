// components/TestimonialsSection.jsx
"use client";

import { useState } from 'react';

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Mock testimonials data (Unchanged)
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, NY",
      rating: 5,
      text: "I've been shopping here for over a year and the quality never disappoints. Fast shipping and excellent customer service!",
      avatar: "👩‍💼",
      purchase: "Women's Winter Collection",
      verified: true
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "San Francisco, CA",
      rating: 5,
      text: "The electronics I bought were exactly as described. Great prices and the bundle deal saved me over $100!",
      avatar: "👨‍💻",
      purchase: "Electronics Bundle",
      verified: true
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      location: "Miami, FL",
      rating: 4,
      text: "Beautiful jewelry at affordable prices. My order arrived quickly and the packaging was lovely. Will definitely shop again!",
      avatar: "👩‍🎨",
      purchase: "Gold Necklace",
      verified: true
    },
    {
      id: 4,
      name: "David Thompson",
      location: "Chicago, IL",
      rating: 5,
      text: "Best online shopping experience I've had. The clothes fit perfectly and the quality is outstanding for the price.",
      avatar: "👨‍🏫",
      purchase: "Men's Casual Wear",
      verified: true
    },
    {
      id: 5,
      name: "Jessica Williams",
      location: "Austin, TX",
      rating: 5,
      text: "Customer service went above and beyond when I had an issue with my order. They resolved it immediately. Highly recommend!",
      avatar: "👩‍🍳",
      purchase: "Kitchen Accessories",
      verified: true
    },
    {
      id: 6,
      name: "Alex Kim",
      location: "Seattle, WA",
      rating: 4,
      text: "Great selection of products and easy returns process. The seasonal sale had amazing deals!",
      avatar: "👨‍🔬",
      purchase: "Fitness Equipment",
      verified: true
    }
  ];

  // Stats data
  const stats = [
    { number: "10K+", label: "Happy Customers" },
    { number: "4.8/5", label: "Average Rating" },
    { number: "98%", label: "Recommend Us" },
    { number: "24h", label: "Avg. Delivery" }
  ];

  // Star rating component (Updated colors for dark mode)
  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`text-xl ${
              // Vibrant yellow stars on a dark background
              i < rating ? 'text-yellow-400' : 'text-gray-700'
            }`}
          >
            ★
          </span>
        ))}
        <span className="text-sm text-gray-500 ml-1">({rating}.0)</span>
      </div>
    );
  };

  return (
    // Dark background
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
            What Our Customers Say 💬
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Don't just take our word for it. Read reviews from thousands of satisfied customers.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            // Dark stat card with vibrant number
            <div key={index} className="text-center p-6 bg-gray-900 rounded-xl border border-gray-800 shadow-xl hover:border-cyan-700 transition-colors">
              <div className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              // Dark testimonial card
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-2xl hover:shadow-cyan-900/50 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              {/* Rating */}
              <StarRating rating={testimonial.rating} />

              {/* Testimonial Text */}
              <p className="text-white my-4 leading-relaxed italic text-lg">
                "{testimonial.text}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-cyan-400">
                      {testimonial.name}
                    </h4>
                    {testimonial.verified && (
                      // Verified badge in vibrant color
                      <span className="text-purple-400 text-sm" title="Verified Purchase">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                  <p className="text-gray-600 text-xs mt-1">
                    Purchased: <span className="text-gray-400">{testimonial.purchase}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="bg-gray-900 rounded-2xl p-10 text-center border border-purple-800 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6">
            Join Thousands of Happy Customers
          </h3>
          <div className="flex flex-wrap justify-center gap-10">
            
            {/* Badge 1: Verified Reviews */}
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-purple-900/50 rounded-full flex items-center justify-center border border-purple-700">
                <span className="text-purple-400 text-xl">✓</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">Verified Reviews</div>
                <div className="text-gray-500 text-sm">All from real customers</div>
              </div>
            </div>
            
            {/* Badge 2: Rating */}
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-cyan-900/50 rounded-full flex items-center justify-center border border-cyan-700">
                <span className="text-cyan-400 text-xl">⭐</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">4.8/5 Stars</div>
                <div className="text-gray-500 text-sm">Average rating</div>
              </div>
            </div>
            
            {/* Badge 3: Recommend */}
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-red-900/50 rounded-full flex items-center justify-center border border-red-700">
                <span className="text-red-400 text-xl">❤️</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">98% Recommend</div>
                <div className="text-gray-500 text-sm">Would shop again</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section (Full Gradient) */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-cyan-800/40 to-purple-800/40 rounded-2xl p-10 max-w-3xl mx-auto border border-cyan-700/50 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-gray-400 mb-6">
              Join thousands of satisfied customers who trust us for quality products and exceptional service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Primary CTA Button (Gradient) */}
              <button className="bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-cyan-500 hover:to-purple-500 transition-colors shadow-lg shadow-cyan-900/50">
                Shop Best Sellers
              </button>
              {/* Secondary CTA Button (Outline) */}
              <button className="border border-gray-700 text-gray-400 px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 hover:text-white transition-colors">
                Read More Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}