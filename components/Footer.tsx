'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const [logoError, setLogoError] = useState(false);
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              {!logoError ? (
                <div className="relative h-12 w-48 brightness-0 invert">
                  <Image
                    src="/images/logo.png"
                    alt="Vanigasevai Logo"
                    fill
                    className="object-contain"
                    onError={() => setLogoError(true)}
                  />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-black text-xl">
                    V
                  </div>
                  <span className="text-2xl font-black tracking-tighter text-white">
                    VANIGA<span className="text-indigo-400">SEVAI</span>
                  </span>
                </div>
              )}
            </Link>
            <p className="text-sm leading-relaxed">
              Chennai-based professional services firm simplifying business registration, taxation, and legal compliance for startups and SMEs across India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link href="/consultation" className="hover:text-white transition-colors">Book Consultation</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Latest Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6">Services</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/services/business-registration" className="hover:text-white transition-colors">Business Registration</Link></li>
              <li><Link href="/services/taxation" className="hover:text-white transition-colors">Taxation Services</Link></li>
              <li><Link href="/services/intellectual-property" className="hover:text-white transition-colors">Intellectual Property</Link></li>
              <li><Link href="/services/legal-documentation" className="hover:text-white transition-colors">Legal Documentation</Link></li>
              <li><Link href="/services/accounting" className="hover:text-white transition-colors">Accounting & Auditing</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-indigo-500 shrink-0" />
                <span>Plot No-90, 3rd Cross St, Phase 2, Thirumalai Nagar Annexe, Perungudi, Chennai-600096, Tamil Nadu</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-indigo-500 shrink-0" />
                <span>+91 81444 14507</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-indigo-500 shrink-0" />
                <span>contact@vanigasevai.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© {new Date().getFullYear()} Vanigasevai. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
