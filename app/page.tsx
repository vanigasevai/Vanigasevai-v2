'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Users, Award, Clock, Shield } from 'lucide-react';
import { SERVICES, TESTIMONIALS } from '@/lib/data';
import ServiceCard from '@/components/ServiceCard';

export default function Home() {
  const popularServices = SERVICES.slice(0, 6);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 text-center lg:text-left"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold tracking-wider uppercase mb-6">
                Chennai&apos;s Trusted Business Partner
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Simplifying <span className="text-indigo-600">Business</span>, Tax & Legal Compliance
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0">
                Start your business, manage taxes, and stay compliant with expert Chartered Accountants and Legal Professionals. We handle the complexity so you can focus on growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">

                <a
                  href="https://wa.me/918144414507"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all flex items-center justify-center"
                >
                  WhatsApp Expert
                </a>
              </div>

              <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-70 grayscale">
                <div className="flex items-center gap-2">
                  <Award size={24} />
                  <span className="text-sm font-semibold">ISO Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={24} />
                  <span className="text-sm font-semibold">100% Secure</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block lg:w-1/2 relative"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <Image
                  src="https://picsum.photos/seed/business/800/800"
                  alt="Business Professionals"
                  fill
                  className="object-cover rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="bg-green-100 text-green-600 p-3 rounded-full">
                      <Users size={24} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">1000+</p>
                      <p className="text-xs text-slate-500 font-medium">Businesses Served</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Popular Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Comprehensive solutions for every stage of your business journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center text-indigo-600 font-bold hover:underline"
            >
              View All Services <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Why Choose Vanigasevai?</h2>
              <div className="space-y-6">
                {[
                  { title: '15+ Years Experience', desc: 'Deep domain expertise in Indian taxation and corporate laws.', icon: <Clock className="text-indigo-600" /> },
                  { title: 'Expert CA & Legal Team', desc: 'Qualified professionals dedicated to your business success.', icon: <Users className="text-indigo-600" /> },
                  { title: 'Transparent Pricing', desc: 'No hidden costs. Clear and upfront professional fee structure.', icon: <Shield className="text-indigo-600" /> },
                  { title: 'Quick Online Processing', desc: 'Streamlined digital workflows for faster approvals.', icon: <CheckCircle2 className="text-indigo-600" /> },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-slate-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/office/800/450"
                  alt="Our Office"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Simple Process</h2>
            <p className="text-slate-600">How we help you achieve your business goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Discuss your requirements with our experts.' },
              { step: '02', title: 'Document Collection', desc: 'Submit necessary documents through our secure portal.' },
              { step: '03', title: 'Application Filing', desc: 'We handle all government filings and follow-ups.' },
              { step: '04', title: 'Approval & Delivery', desc: 'Receive your certificates and start your business.' },
            ].map((item, index) => (
              <div key={index} className="relative p-8 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Step {item.step}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-3 mt-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-slate-400">Trusted by over 1000+ businesses across India.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                <div className="flex gap-1 text-green-400 mb-6">
                  {[...Array(5)].map((_, i) => <Award key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-300 italic mb-8 leading-relaxed">
                  &quot;{testimonial.content}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-indigo-400">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Leadership</h2>
            <p className="text-slate-600">The experts driving our mission forward.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="relative w-32 h-32 shrink-0 rounded-2xl overflow-hidden">
                <Image
                  src="/images/Ealim Nesa Giftson I.jpeg"
                  alt="Ealim Nesa Giftson I"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Ealim Nesa Giftson I</h3>
                <p className="text-indigo-600 font-bold text-sm uppercase tracking-wider mb-2">Founder</p>
                <p className="text-slate-500 text-sm">BTech LLB(Hons)</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="relative w-32 h-32 shrink-0 rounded-2xl overflow-hidden">
                <Image
                  src="/images/Evangelin Raja Kiruba I.jpeg"
                  alt="Evangelin Raja Kiruba I"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Evangelin Raja Kiruba I</h3>
                <p className="text-indigo-600 font-bold text-sm uppercase tracking-wider mb-2">CEO</p>
                <p className="text-slate-500 text-sm">Chief Executive Officer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-600 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Business Today</h2>
              <p className="text-indigo-100 mb-10 max-w-2xl mx-auto text-lg">
                Don&apos;t let compliance hold you back. Join 1000+ entrepreneurs who trusted Vanigasevai for their business journey.
              </p>
              <Link
                href="/consultation"
                className="inline-block bg-white text-indigo-600 px-10 py-4 rounded-full font-bold hover:bg-slate-100 transition-all shadow-xl"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
