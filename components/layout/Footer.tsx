"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MessageCircle, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribe:', email);
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#061B47] text-white">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Top Section - Brand & Contact */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">NigerianGroups.com</h2>
          <p className="text-gray-300 text-sm sm:text-base mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            Connecting Nigerian communities worldwide, one group, one full network,
            and stronger bonds across the diaspora
          </p>
          
          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm">
            <a href="mailto:info@nigeriangroups.com" className="flex items-center gap-2 hover:text-[#DAA520] transition-colors">
              <Mail className="h-4 w-4" />
              <span>info@nigeriangroups.com</span>
            </a>
            <a href="tel:+18883224487" className="flex items-center gap-2 hover:text-[#DAA520] transition-colors">
              <Phone className="h-4 w-4" />
              <span>+1 (888) 322-4487</span>
            </a>
            <button className="flex items-center gap-2 hover:text-[#DAA520] transition-colors">
              <MessageCircle className="h-4 w-4" />
              <span>chat@clarity</span>
            </button>
          </div>
        </div>

        {/* Middle Section - Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12 max-w-4xl mx-auto">
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-base sm:text-lg">Quick Links</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/browse-groups" className="text-gray-300 hover:text-white transition-colors">
                  Browse Groups
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-white transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/add-group" className="text-gray-300 hover:text-white transition-colors">
                  Add A Group
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4 text-base sm:text-lg">Resources</h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-300 hover:text-white transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/opportunities" className="text-gray-300 hover:text-white transition-colors">
                  Opportunities
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-gray-300 hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/help-center" className="text-gray-300 hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="max-w-xl mx-auto mb-10 sm:mb-12">
          <div className="text-center mb-6">
            <h3 className="font-semibold text-lg sm:text-xl mb-2">Stay Updated</h3>
            <p className="text-gray-300 text-sm sm:text-base">
              Subscribe to our newsletter to be the latest<br className="hidden sm:block" />
              news and community alerts
            </p>
          </div>
          
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-[#DAA520] h-11 sm:h-12"
              required
            />
            <Button 
              type="submit"
              className="bg-[#DAA520] hover:bg-[#c99a1c] text-[#061B47] font-semibold h-11 sm:h-12 px-6 sm:px-8 w-full sm:w-auto"
            >
              Subscribe
            </Button>
          </form>
        </div>

        {/* Social Media */}
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-sm sm:text-base mb-4">Follow Us</p>
          <div className="flex items-center justify-center gap-4">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-[#DAA520] flex items-center justify-center transition-colors"
            >
              <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-[#DAA520] flex items-center justify-center transition-colors"
            >
              <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-[#DAA520] flex items-center justify-center transition-colors"
            >
              <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-[#DAA520] flex items-center justify-center transition-colors"
            >
              <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-gray-300">
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span className="hidden sm:inline">•</span>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="hidden sm:inline">•</span>
            <Link href="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <span className="hidden sm:inline">•</span>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
          <p className="text-center text-xs sm:text-sm text-gray-400 mt-4">
            © {currentYear} NigerianGroups.com. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
