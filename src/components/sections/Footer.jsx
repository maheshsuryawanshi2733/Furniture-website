import React from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
  useGSAP(() => {
    gsap.to(".footer-content", {
      scrollTrigger: {
        trigger: ".footer-section",
        start: "top 80%",
        end: "top 20%",
        scrub: 1.5,
      },
      opacity: 1,
      y: 0,
      ease: "power2.out"
    })
  })

  return (
    <footer className="footer-section relative w-full bg-gradient-to-b from-black to-dark-brown text-milk overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-10 w-72 h-72 bg-light-brown rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-10 w-72 h-72 bg-mid-brown rounded-full blur-3xl"></div>
      </div>

      <div className="footer-content opacity-0 translate-y-10 relative z-10">
        {/* Thank You Section */}
        <div className="container mx-auto px-5 md:px-10 py-20 md:py-32 border-b border-light-brown/30">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-light-brown mb-6">
              Thank You for Your Trust
            </h2>
            <p className="text-lg md:text-xl text-milk-yellow max-w-3xl mx-auto leading-relaxed">
              We sincerely appreciate your choice to bring comfort and style into your home with our furniture. 
              Your satisfaction is our greatest reward, and we're committed to delivering excellence in every piece.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-light-brown/20 rounded-full mb-4">
                <svg className="w-8 h-8 text-light-brown" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.8l.286 1.715a1 1 0 01-.96 1.201h-1.217l.292 1.754a.5.5 0 00.588.588l1.754.292v1.217a1 1 0 01-1.201.96l-1.715-.286a1 1 0 01-.8-.986V3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-milk mb-2">Call Us</h3>
              <p className="text-milk-yellow">+1 (555) 123-4567</p>
              <p className="text-milk-yellow text-sm">Mon - Fri, 9 AM - 6 PM</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-light-brown/20 rounded-full mb-4">
                <svg className="w-8 h-8 text-light-brown" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-milk mb-2">Email Us</h3>
              <p className="text-milk-yellow">info@furniture.com</p>
              <p className="text-milk-yellow text-sm">support@furniture.com</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-light-brown/20 rounded-full mb-4">
                <svg className="w-8 h-8 text-light-brown" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-milk mb-2">Visit Us</h3>
              <p className="text-milk-yellow">123 Furniture Street</p>
              <p className="text-milk-yellow text-sm">New York, NY 10001</p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="container mx-auto px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-light-brown text-center mb-12">
              Get in Touch
            </h3>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-milk-yellow font-semibold mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Your name" 
                    className="w-full px-4 py-3 bg-dark-brown border border-light-brown/30 rounded-lg text-milk focus:border-light-brown focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-milk-yellow font-semibold mb-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com" 
                    className="w-full px-4 py-3 bg-dark-brown border border-light-brown/30 rounded-lg text-milk focus:border-light-brown focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-milk-yellow font-semibold mb-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="How can we help?" 
                  className="w-full px-4 py-3 bg-dark-brown border border-light-brown/30 rounded-lg text-milk focus:border-light-brown focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-milk-yellow font-semibold mb-2">Message</label>
                <textarea 
                  placeholder="Tell us more..." 
                  rows="5"
                  className="w-full px-4 py-3 bg-dark-brown border border-light-brown/30 rounded-lg text-milk focus:border-light-brown focus:outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-light-brown hover:bg-yellow-brown text-dark-brown font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Social Links & Bottom */}
        <div className="border-t border-light-brown/30">
          <div className="container mx-auto px-5 md:px-10 py-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Social Links */}
              <div className="flex items-center gap-6">
                <p className="text-milk-yellow font-semibold">Follow Us:</p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-light-brown/20 hover:bg-light-brown/40 rounded-full flex items-center justify-center transition-all">
                    <svg className="w-5 h-5 text-light-brown" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-light-brown/20 hover:bg-light-brown/40 rounded-full flex items-center justify-center transition-all">
                    <svg className="w-5 h-5 text-light-brown" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-light-brown/20 hover:bg-light-brown/40 rounded-full flex items-center justify-center transition-all">
                    <svg className="w-5 h-5 text-light-brown" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/></svg>
                  </a>
                </div>
              </div>

              {/* Copyright */}
              <div className="text-center md:text-right">
                <p className="text-milk-yellow text-sm">
                  &copy; 2025 Furniture Co. All rights reserved.
                </p>
                <p className="text-milk-yellow text-sm mt-1">
                  Designed with ❤️ for your comfort
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer