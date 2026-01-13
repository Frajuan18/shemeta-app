"use client";

import React, { useState } from 'react';

/**
 * A responsive and feature-rich footer component inspired by e-commerce sites,
 * incorporating subscription, link columns, social media, and payment methods.
 * Styled with Tailwind CSS to be dark and modern.
 *
 * NOTE: The "use client" directive is necessary for the useState hook used for the newsletter form.
 */
const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Using standard console log for simulation as external API calls are not available here.
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // Simulate subscription
      console.log('Subscribed:', email);
      setIsSubscribed(true);
      setEmail('');
      // Show success message temporarily
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  // Structured link data for the footer columns
  const footerLinks = {
    shop: [
      { name: 'All Products', href: '/products' },
      { name: 'New Arrivals', href: '/new' },
      { name: 'Best Sellers', href: '/bestsellers' },
      { name: 'Sale Items', href: '/sale' },
      { name: 'Gift Cards', href: '/gift-cards' }
    ],
    customer: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'Shipping Info', href: '/shipping' },
      { name: 'Returns & Exchanges', href: '/returns' },
      { name: 'Size Guide', href: '/size-guide' },
      { name: 'FAQs', href: '/faq' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Sustainability', href: '/sustainability' },
      { name: 'Affiliate Program', href: '/affiliate' }
    ]
  };

  // Social media icon data (using inline SVG)
  const socialLinks = [
    {
      name: 'Facebook',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Twitter',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.22 14.815 3.73 13.664 3.73 12.367s.49-2.448 1.396-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.906.875 1.396 2.026 1.396 3.323s-.49 2.448-1.396 3.323c-.875.807-2.026 1.297-3.323 1.297z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    }
  ];

  // Payment methods data
  const paymentMethods = [
    { name: 'Visa', icon: '💳' },
    { name: 'Mastercard', icon: '💳' },
    { name: 'PayPal', icon: '💰' },
    { name: 'Apple Pay', icon: '📱' },
    { name: 'Google Pay', icon: '📱' },
    { name: 'Amazon Pay', icon: '🛒' }
  ];

  // Helper component to render a column of links
  const LinkColumn = ({ title, links }) => (
    <div>
      <h3 className="text-lg font-semibold mb-4 text-indigo-400">{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="bg-gray-900 text-white mt-12 py-8 px-4 sm:px-6 lg:px-8 shadow-2xl">
      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION: Branding, Newsletter, and Navigation Links */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:grid-cols-4 border-b border-gray-700 pb-8 mb-8">

          {/* Column 1: Brand & Newsletter (Takes up 1-2 columns on LG/XL) */}
          <div className="md:col-span-1 lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6">
              {/* Logo/Branding - kept the blue/purple gradient style */}
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                ModularApp
              </span>
            </a>

            <p className="text-gray-400 mb-6 max-w-lg leading-relaxed">
              Your trusted destination for quality products and exceptional service.
              We're committed to bringing you the best shopping experience online.
            </p>

            {/* Newsletter Subscription */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-3 text-white">Subscribe to our newsletter</h3>
              {isSubscribed ? (
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-lg shadow-inner">
                  Thank you for subscribing! 🎉
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Columns 2, 3, 4: Navigation Links (Grid on desktop, stacked on mobile) */}
          <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-2 lg:col-span-2 gap-8">
            <LinkColumn title="Shop" links={footerLinks.shop} />
            <LinkColumn title="Customer Service" links={footerLinks.customer} />
            <LinkColumn title="Company" links={footerLinks.company} />
          </div>
        </div>

        {/* BOTTOM SECTION: Copyright, Social, Payment, and Legal */}
        <div className="flex flex-col-reverse md:flex-col space-y-8 md:space-y-0">

          {/* Row 1: Legal Links & Social Icons */}
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 mb-6">

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm order-2 sm:order-1">
              <a
                href="/privacy"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="/cookies"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookies
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 order-1 sm:order-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-indigo-600 hover:text-white transition-all group shadow-md"
                  aria-label={social.name}
                >
                  <div className="group-hover:scale-110 transition-transform">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Row 2: Copyright and Payment Methods (Flex center) */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-700">

            {/* Copyright */}
            <div className="text-gray-500 text-sm">
              © {new Date().getFullYear()} ModularApp Inc. All rights reserved.
            </div>

            {/* Trust Badges and Payment Methods */}
            <div className="flex items-center flex-wrap justify-center gap-6">

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-gray-500 text-sm">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Secure SSL
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  30-Day Guarantee
                </span>
              </div>

              {/* Payment Methods */}
              <div className="flex items-center gap-3">
                <span className="text-gray-400 text-sm hidden sm:inline">We accept:</span>
                <div className="flex gap-2">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.name}
                      className="text-xl"
                      title={method.name}
                    >
                      {method.icon}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;