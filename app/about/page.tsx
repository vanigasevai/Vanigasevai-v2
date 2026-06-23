'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Target, Eye } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="https://picsum.photos/seed/chennai/1920/1080" 
            alt="Chennai City" 
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
              About Vanigasevai
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              We are a Chennai-based professional services firm dedicated to simplifying the complex world of business registration, taxation, and legal compliance for entrepreneurs across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Vanigasevai was founded with a single mission: to empower entrepreneurs by removing the legal and financial hurdles of starting and running a business. We understand that founders should spend their time building products and serving customers, not getting lost in paperwork.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Over the last 15 years, we have grown from a small consultancy in Chennai to a trusted partner for over 1000+ businesses nationwide. Our team of Chartered Accountants, Corporate Consultants, and Legal Advisors work together to provide holistic solutions.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-3xl font-bold text-indigo-600 mb-1">15+</p>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Years Experience</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-3xl font-bold text-indigo-600 mb-1">1000+</p>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Clients Served</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://picsum.photos/seed/team/800/800" 
                  alt="Our Team" 
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To simplify business compliance and legal processes for entrepreneurs through professional guidance and technology, enabling them to focus on innovation and growth.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-8">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To become the most trusted and reliable partner for businesses in India, known for our integrity, expertise, and commitment to client success.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
