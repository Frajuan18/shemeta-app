"use client";

import { useState } from 'react';

// Spinner component for submitting state
const LoadingSpinner = () => (
  <span className="flex items-center justify-center gap-2">
    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    Sending...
  </span>
);

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500)); // Increased delay for better visual feedback
      console.log('Form submitted:', formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      // Wait longer to show success/error message
      setTimeout(() => setSubmitStatus(''), 7000); 
    }
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email Us",
      details: "support@storefront.com",
      description: "Send us an email anytime",
      link: "mailto:support@storefront.com"
    },
    {
      icon: "📞",
      title: "Call Us",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri from 8am to 6pm",
      link: "tel:+15551234567"
    },
    {
      icon: "💬",
      title: "Live Chat",
      details: "Start chatting",
      description: "24/7 customer support",
      link: "#chat"
    },
    {
      icon: "📍",
      title: "Visit Us",
      details: "123 Commerce St, City",
      description: "Visit our flagship store",
      link: "#location"
    }
  ];

  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business days. We use premium logistics partners for timely deliveries."
    },
    {
      question: "What is your return policy?",
      answer: "We offer 30-day hassle-free returns for all items in original condition. Free returns are available for all domestic customers."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to over 50 countries worldwide. Shipping costs and times are calculated at checkout based on location and weight."
    },
    {
      question: "How can I track my order?",
      answer: "You'll receive a detailed tracking number via email once your order ships. You can also view real-time updates in your account dashboard."
    }
  ];

  return (
    // Main dark section background
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950" id="contact">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
            Connect With Our Team 🚀
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Whether you have a question about an order or a partnership inquiry, we're here to provide assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Information Column */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-8">
              Reach Out Directly
            </h3>
            
            {/* Contact Methods */}
            <div className="space-y-6 mb-10">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.link}
                  className="flex items-start gap-4 p-5 bg-gray-900 rounded-xl border border-gray-800 hover:border-cyan-700 hover:shadow-xl hover:shadow-cyan-900/10 transition-all duration-300 group"
                >
                  <div className="text-3xl group-hover:scale-110 transition-transform">
                    {method.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-cyan-400 group-hover:text-purple-400 transition-colors">
                      {method.title}
                    </h4>
                    <p className="text-white font-medium mt-1">
                      {method.details}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      {method.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6 shadow-lg">
              <h4 className="font-semibold text-white mb-4 border-b border-gray-800 pb-3">Operational Hours</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Monday - Friday</span>
                  <span className="font-medium text-cyan-400">8:00 AM - 6:00 PM (EST)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Saturday</span>
                  <span className="font-medium text-gray-300">9:00 AM - 4:00 PM (EST)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Sunday</span>
                  <span className="font-medium text-red-400">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-8">
              Send us a Message
            </h3>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="bg-green-900/50 border border-green-700 text-green-300 px-4 py-3 rounded-lg mb-6 shadow-md">
                <span className="font-bold">Success!</span> Your message has been sent. We'll get back to you within 24 hours.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-6 shadow-md">
                <span className="font-bold">Error:</span> There was an issue sending your message. Please verify your details and try again.
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    // Dark input styling with vibrant focus ring
                    className="w-full px-4 py-3 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors placeholder-gray-500"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors placeholder-gray-500"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors appearance-none"
                >
                  <option value="" className="bg-gray-800 text-gray-500">Select a subject</option>
                  <option value="general" className="bg-gray-800">General Inquiry</option>
                  <option value="order" className="bg-gray-800">Order Support</option>
                  <option value="returns" className="bg-gray-800">Returns & Refunds</option>
                  <option value="shipping" className="bg-gray-800">Shipping Information</option>
                  <option value="product" className="bg-gray-800">Product Questions</option>
                  <option value="other" className="bg-gray-800">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors resize-vertical placeholder-gray-500"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              {/* Submit Button with Gradient */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300
                         bg-gradient-to-r from-cyan-600 to-purple-600 text-white
                         hover:from-cyan-500 hover:to-purple-500
                         disabled:from-gray-700 disabled:to-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed shadow-lg shadow-purple-900/50"
              >
                {isSubmitting ? <LoadingSpinner /> : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Quick answers to help you navigate your shopping experience effortlessly.
            </p>
          </div>

          {/* FAQ Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-900 p-6 rounded-xl border border-gray-800 shadow-xl hover:border-purple-700 transition-all"
              >
                <h4 className="font-bold text-cyan-400 mb-3 text-lg">
                  {faq.question}
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup (Gradient Background) */}
        <div className="mt-20 bg-gradient-to-r from-cyan-800/40 to-purple-800/40 rounded-2xl p-10 text-center text-white border border-cyan-700/50 shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">
            Stay Updated & Get 10% Off
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive deals, early access to new arrivals, and special member offers delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              // Light input field on a vibrant background
              className="flex-1 px-5 py-3 rounded-lg text-gray-900 bg-white/95 focus:outline-none focus:ring-2 focus:ring-white transition-colors placeholder-gray-500"
            />
            {/* Subscription Button (Contrast) */}
            <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap shadow-md">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}