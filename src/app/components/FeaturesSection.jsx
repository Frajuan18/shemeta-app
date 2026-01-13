// components/FeaturesSection.jsx
const features = [
  {
    name: "Fast Delivery",
    description: "Get your products delivered in record time with our optimized logistics.",
    icon: (
      // Icon color changed to Cyan-400
      <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    // Background color for the icon container - Cyan dominant
    bgColor: "bg-cyan-900/40"
  },
  {
    name: "Secure Payment",
    description: "Your transactions are protected with bank-level security encryption.",
    icon: (
      // Icon color changed to Green-400
      <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    // Background color for the icon container - Green dominant
    bgColor: "bg-green-900/40"
  },
  {
    name: "24/7 Support",
    description: "Our customer support team is available around the clock to help you.",
    icon: (
      // Icon color changed to Purple-400
      <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    // Background color for the icon container - Purple dominant
    bgColor: "bg-purple-900/40"
  }
];

export default function FeaturesSection() {
  return (
    // Section background changed to dark
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Gradient Text */}
        <h2 className="text-4xl font-extrabold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
          Why Choose Storefront?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              // Dark card style with border, rounded corners, and shadow effect
              className="text-center p-8 rounded-xl bg-gray-900 border border-gray-800 shadow-2xl hover:border-cyan-700 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Icon Container - Vibrant background */}
              <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 border border-current`}>
                {feature.icon}
              </div>
              
              {/* Feature Name - White text */}
              <h3 className="text-xl font-bold text-white mb-3">{feature.name}</h3>
              
              {/* Description - Gray text */}
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}