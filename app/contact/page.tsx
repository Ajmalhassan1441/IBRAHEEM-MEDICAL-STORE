'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: "📞",
      title: "Call Us",
      details: ["+923001234567", "+9230071234567"],
      timing: "Mon-Sat: 9AM - 9PM",
      color: "bg-blue-50 dark:bg-blue-900/20",
      hoverColor: "hover:bg-blue-100 dark:hover:bg-blue-900/30"
    },
    {
      icon: "✉️",
      title: "Email Us",
      details: ["info@ibraheemstore.com", "support@ibraheemstore.com"],
      timing: "24/7 Support",
      color: "bg-green-50 dark:bg-green-900/20",
      hoverColor: "hover:bg-green-100 dark:hover:bg-green-900/30"
    },
    {
      icon: "📍",
      title: "Visit Us",
      details: ["123, Health Street", "Lahore, Pakistan"],
      timing: "Mon-Sat: 9AM - 9PM",
      color: "bg-purple-50 dark:bg-purple-900/20",
      hoverColor: "hover:bg-purple-100 dark:hover:bg-purple-900/30"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Page Header */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl md:text-3xl font-bold border-l-4 border-green-600 pl-3 inline-block">
          Contact Us 📞
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3">
          We're here to help! Get in touch with us anytime.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {contactMethods.map((method, index) => (
          <div
            key={index}
            className={`${method.color} ${method.hoverColor} rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-up`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-5xl mb-4 animate-bounce">{method.icon}</div>
            <h3 className="font-semibold text-lg mb-2">{method.title}</h3>
            {method.details.map((detail, i) => (
              <p key={i} className="text-gray-600 dark:text-gray-300">{detail}</p>
            ))}
            <p className="text-sm text-green-600 mt-2">{method.timing}</p>
          </div>
        ))}
      </div>

      {/* Map and Form Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">📝</span>
            <h2 className="text-xl font-bold">Send us a Message</h2>
          </div>

          {isSubmitted && (
            <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded-lg animate-fade-in">
              ✅ Thank you for contacting us! We'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
                  placeholder="+923001234567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subject *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
                >
                  <option value="">Select Subject</option>
                  <option value="Order Inquiry">Order Inquiry</option>
                  <option value="Product Question">Product Question</option>
                  <option value="Return/Refund">Return/Refund</option>
                  <option value="Complaint">Complaint</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 dark:bg-gray-700 dark:border-gray-600 transition-all duration-300"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Sending...
                </>
              ) : (
                <>
                  <span>✉️</span>
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* Map and Address */}
        <div className="space-y-6">
          {/* Map */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span>🗺️</span>
              Find Us
            </h2>
            <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-64 flex items-center justify-center overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217992.57935266607!2d74.20479589999999!3d31.4828044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919039aab1e6eef%3A0x8cdc8bec720f617b!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Store Location"
                className="hover:scale-105 transition-transform duration-500"
              ></iframe>
            </div>
            <div className="mt-4 text-center">
              <p className="text-gray-600 dark:text-gray-300">
                123, Health Street, Lahore, Pakistan
              </p>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-red-50 dark:bg-red-900/20 rounded-2xl p-6 border border-red-200 dark:border-red-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <h3 className="font-bold text-red-600 dark:text-red-400 text-lg mb-2 flex items-center gap-2">
              <span>🚨</span>
              Emergency?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              For urgent medical assistance, please call our 24/7 helpline:
            </p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400 animate-pulse">
              +923001234567
            </p>
          </div>

          {/* Social Media */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
            <h3 className="font-semibold text-lg mb-3">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-all duration-300 hover:scale-110 hover:rotate-12">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white hover:bg-sky-600 transition-all duration-300 hover:scale-110 hover:rotate-12">
                t
              </a>
              <a href="#" className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white hover:bg-pink-700 transition-all duration-300 hover:scale-110 hover:rotate-12">
                i
              </a>
              <a href="#" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-green-700 transition-all duration-300 hover:scale-110 hover:rotate-12">
                w
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-12 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
        <h2 className="text-xl font-bold mb-4 text-center">❓ Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="hover:translate-x-2 transition-all duration-300">
            <h3 className="font-semibold text-green-600">How long does delivery take?</h3>
            <p className="text-gray-500 text-sm mt-1">Delivery typically takes 1-2 working days in major cities.</p>
          </div>
          <div className="hover:translate-x-2 transition-all duration-300">
            <h3 className="font-semibold text-green-600">Is cash on delivery available?</h3>
            <p className="text-gray-500 text-sm mt-1">Yes, COD is available on all orders.</p>
          </div>
          <div className="hover:translate-x-2 transition-all duration-300">
            <h3 className="font-semibold text-green-600">Are products 100% original?</h3>
            <p className="text-gray-500 text-sm mt-1">Yes, we guarantee 100% authentic medicines.</p>
          </div>
          <div className="hover:translate-x-2 transition-all duration-300">
            <h3 className="font-semibold text-green-600">What is the return policy?</h3>
            <p className="text-gray-500 text-sm mt-1">Returns accepted within 7 days of delivery.</p>
          </div>
        </div>
      </div>
    </div>
  );
}