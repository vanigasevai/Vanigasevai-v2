'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Calculator, Briefcase, Shield, CheckCircle2, Headphones, Mic } from 'lucide-react';
import Link from 'next/link';

export default function Advisory() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-indigo-900 text-white py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image 
            src="https://picsum.photos/seed/advisory/1920/1080" 
            alt="Advisory Background" 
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
              Expert Advisory Services
            </h1>
            <p className="text-lg text-indigo-100 leading-relaxed">
              Connect with our experienced Chartered Accountants, Legal Advisors, and Corporate Consultants for professional guidance tailored to your business needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Leadership</h2>
            <p className="text-slate-400">The visionaries behind Vanigasevai.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Founder */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 p-8 text-center"
            >
              <div className="relative w-48 h-48 mx-auto mb-8 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                <Image 
                  src="/images/Ealim Nesa Giftson I.jpeg" 
                  alt="Ealim Nesa Giftson I" 
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-1">Ealim Nesa Giftson I</h3>
              <p className="text-indigo-400 font-semibold mb-4 uppercase tracking-wider text-sm">Founder</p>
              <p className="text-slate-400 font-medium">BTech LLB(Hons)</p>
              <p className="mt-6 text-slate-500 text-sm leading-relaxed">
                A visionary legal and technical expert with a passion for simplifying business compliance for Indian entrepreneurs.
              </p>
            </motion.div>

            {/* CEO */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 p-8 text-center"
            >
              <div className="relative w-48 h-48 mx-auto mb-8 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                <Image 
                  src="/images/Evangelin Raja Kiruba I.jpeg" 
                  alt="Evangelin Raja Kiruba I" 
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-1">Evangelin Raja Kiruba I</h3>
              <p className="text-indigo-400 font-semibold mb-4 uppercase tracking-wider text-sm">Chief Executive Officer</p>
              <p className="text-slate-400 font-medium">CEO</p>
              <p className="mt-6 text-slate-500 text-sm leading-relaxed">
                Driving the strategic growth and operational excellence of Vanigasevai to serve businesses nationwide.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Professional Network</h2>
            <p className="text-slate-600">A multi-disciplinary team of professionals at your service.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Chartered Accountants', icon: <Calculator size={24} />, desc: 'Expert financial auditing and tax planning.' },
              { title: 'Corporate Consultants', icon: <Briefcase size={24} />, desc: 'Strategic business growth and structuring.' },
              { title: 'Legal Advisors', icon: <Shield size={24} />, desc: 'Comprehensive legal support and documentation.' },
              { title: 'Compliance Experts', icon: <CheckCircle2 size={24} />, desc: 'Ensuring your business stays regulatory compliant.' },
            ].map((item, index) => (
              <div key={index} className="p-8 bg-slate-50 rounded-2xl text-center hover:bg-indigo-600 hover:text-white transition-all group">
                <div className="w-14 h-14 bg-white text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-slate-500 group-hover:text-indigo-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Book a Consultation</h2>
            <p className="text-slate-600">Get direct access to our experts via online consultation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Headphones size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">CA Consultation</h3>
              <p className="text-slate-600 mb-8">
                Speak with a qualified Chartered Accountant for tax planning, GST advice, or financial auditing.
              </p>
              <Link 
                href="/consultation" 
                className="mt-auto bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all"
              >
                Book CA Now
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                <Mic size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Lawyer Consultation</h3>
              <p className="text-slate-600 mb-8">
                Get legal advice from experienced advocates for business contracts, disputes, or property matters.
              </p>
              <Link 
                href="/consultation" 
                className="mt-auto bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-all"
              >
                Book Lawyer Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
