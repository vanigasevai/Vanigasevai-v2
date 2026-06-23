'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Clock,
  ShieldCheck,
  HelpCircle,
  Info,
  MessageCircle,
  Star,
  Phone,
  Mail,
  ChevronRight,
  Award,
  Briefcase,
  Users,
  ThumbsUp,
  ExternalLink,
  Copy,
  Sparkles,
  Zap,
  LockIcon
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';

export default function ServiceDetail() {
  const params = useParams();
  const serviceId = params.serviceId as string;
  const [activeSection, setActiveSection] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const service = SERVICES.find(s => s.id === serviceId);
  if (!service) {
    notFound();
  }

  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98]);

  useEffect(() => {
    if (!service.details) return;

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['overview', 'documents', 'process', 'faqs'];

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [service]);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <Info size={18} /> },
    { id: 'documents', label: 'Documents', icon: <FileText size={18} /> },
    { id: 'process', label: 'Process', icon: <Clock size={18} /> },
    ...(service.details?.faqs ? [{ id: 'faqs', label: 'FAQs', icon: <HelpCircle size={18} /> }] : []),
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const copyWhatsAppNumber = () => {
    navigator.clipboard.writeText('+918144414507');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stats = [
    { icon: <Users size={20} />, value: '1000+', label: 'Businesses Served', color: 'blue' },
    { icon: <Star size={20} />, value: '4.9', label: 'Customer Rating', color: 'yellow' },
    { icon: <Award size={20} />, value: '98%', label: 'Success Rate', color: 'green' },
    { icon: <Zap size={20} />, value: '24/7', label: 'Expert Support', color: 'purple' },
  ];

  const colorVariants = {
    blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-100',
    yellow: 'bg-yellow-50 text-yellow-600 group-hover:bg-yellow-100',
    green: 'bg-green-50 text-green-600 group-hover:bg-green-100',
    purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-100',
  };

  return (
    <div className="pt-20 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 min-h-screen" ref={containerRef}>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-[10%] w-72 h-72 bg-indigo-100/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-[5%] w-96 h-96 bg-purple-100/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-1/3 right-[20%] w-48 h-48 bg-blue-100/15 rounded-full blur-[80px] animate-pulse delay-700" />
      </div>

      {/* Hero Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 via-transparent to-purple-600/5" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-50/20 skew-x-12 translate-x-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={`/services/${service.category}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 mb-6 group bg-indigo-50 px-4 py-2 rounded-full transition-all hover:bg-indigo-100"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-300" />
              Back to {service.category?.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </Link>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 mb-6">
              <Sparkles size={14} className="text-indigo-500" />
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Expert-Led Service</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1]">
              {service.title}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mt-2">
                Simplified
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl leading-relaxed">
              {service.description}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5"
              >
                Free Consultation <ChevronRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-slate-700 px-6 py-3 rounded-xl font-bold border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50 transition-all"
              >
                <Phone size={18} /> Call Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20"
      >
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-4 md:p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-4 group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl ${colorVariants[stat.color as keyof typeof colorVariants]} flex items-center justify-center transition-all group-hover:scale-110`}>
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">{stat.value}</div>
                  <div className="text-xs font-medium text-slate-500">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="lg:flex lg:gap-8">
          {/* Side Navigation - Desktop */}
          <aside className="hidden lg:block lg:w-80 shrink-0">
            <div className="sticky top-32">
              <motion.div
                style={{ opacity, scale }}
                className="bg-white rounded-2xl border border-slate-100 shadow-lg overflow-hidden"
              >
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-5">
                  <p className="text-xs font-black text-white/80 uppercase tracking-wider">Navigation</p>
                  <p className="text-white font-bold mt-1">Jump to Section</p>
                </div>
                <nav className="p-4 space-y-1">
                  {navItems.map((item, idx) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group ${activeSection === item.id
                          ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                        }`}
                    >
                      <span className={`transition-transform duration-300 ${activeSection === item.id ? 'scale-110' : 'group-hover:scale-105'}`}>
                        {item.icon}
                      </span>
                      {item.label}
                      {activeSection === item.id && (
                        <ChevronRight size={14} className="ml-auto opacity-50" />
                      )}
                    </motion.button>
                  ))}
                </nav>
              </motion.div>

              {/* Quick Help Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 bg-gradient-to-br from-indigo-600 to-indigo-700 p-6 rounded-2xl text-white relative overflow-hidden group"
              >
                <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                <div className="absolute -left-6 -top-6 w-24 h-24 bg-purple-400/20 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                    <MessageCircle size={24} />
                  </div>
                  <h4 className="text-lg font-bold mb-2">Need Expert Guidance?</h4>
                  <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                    Our specialists are available for a quick chat. Get personalized advice tailored to your business.
                  </p>
                  <div className="space-y-3">
                    <Link
                      href="/consultation"
                      className="inline-flex items-center justify-center gap-2 w-full bg-white text-indigo-600 text-center py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-all"
                    >
                      Book a Call <ChevronRight size={14} />
                    </Link>
                    <button
                      onClick={copyWhatsAppNumber}
                      className="inline-flex items-center justify-center gap-2 w-full bg-white/10 border border-white/20 text-center py-2.5 rounded-xl font-semibold text-sm hover:bg-white/20 transition-all"
                    >
                      {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                      {copied ? 'Copied!' : 'Copy WhatsApp'}
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Trust Badge */}
              <div className="mt-6 flex items-center gap-4 p-5 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <ThumbsUp size={24} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Trusted Partner</p>
                  <p className="text-slate-900 font-bold">ISO 9001:2015 Certified</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 max-w-3xl mx-auto lg:mx-0">
            {service.details ? (
              <div className="space-y-20">
                {/* Overview */}
                <motion.section
                  id="overview"
                  className="scroll-mt-24"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                      <Info size={20} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                      Service Overview
                    </h2>
                  </div>
                  <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                    <div className="prose prose-slate max-w-none">
                      <p className="text-slate-600 leading-relaxed text-base md:text-lg">
                        {service.details.fullDescription}
                      </p>
                    </div>

                    {/* Key Benefits */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                      {[
                        '100% Online Process',
                        'Expert Assistance',
                        'Money-back Guarantee'
                      ].map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                          <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.section>

                {/* Required Documents */}
                <motion.section
                  id="documents"
                  className="scroll-mt-24"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                      <FileText size={20} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                      Required Documents
                    </h2>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                        Standard Document Checklist
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {service.details.requiredDocuments.map((doc, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-indigo-50 transition-all group cursor-default"
                          >
                            <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-green-500 group-hover:text-white transition-all">
                              <CheckCircle2 size={14} className="text-green-600 group-hover:text-white" />
                            </div>
                            <span className="text-slate-700 font-medium text-sm">{doc}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {service.details.businessTypeDocuments && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {service.details.businessTypeDocuments.map((bt, i) => (
                          <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all">
                            <div className="flex items-center gap-2 mb-4">
                              <Briefcase size={18} className="text-indigo-600" />
                              <h4 className="font-bold text-indigo-600 text-sm uppercase tracking-wider">
                                {bt.type}
                              </h4>
                            </div>
                            <ul className="space-y-3">
                              {bt.documents.map((doc, j) => (
                                <li key={j} className="flex items-start gap-2 text-slate-600 text-sm">
                                  <span className="w-1.5 h-1.5 bg-indigo-200 rounded-full mt-1.5 shrink-0"></span>
                                  {doc}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.section>

                {/* Our Process */}
                <motion.section
                  id="process"
                  className="scroll-mt-24"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                      <Clock size={20} />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                      How It Works
                    </h2>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm">
                    <div className="relative">
                      {/* Vertical Line */}
                      <div className="absolute left-[19px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-indigo-200 via-indigo-100 to-transparent hidden md:block" />

                      <div className="space-y-8">
                        {service.details.process.map((step, i) => (
                          <motion.div
                            key={i}
                            className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-6 group"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                                {i + 1}
                              </div>
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-xl text-slate-900 mb-2">Step {i + 1}</h4>
                              <p className="text-slate-600 leading-relaxed">{step}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.section>

                {/* FAQs */}
                {service.details.faqs && (
                  <motion.section
                    id="faqs"
                    className="scroll-mt-24"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                        <HelpCircle size={20} />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                        Frequently Asked Questions
                      </h2>
                    </div>
                    <div className="space-y-4">
                      {service.details.faqs.map((faq, i) => (
                        <motion.div
                          key={i}
                          className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <button
                            onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                            className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                          >
                            <span className="flex items-start gap-3">
                              <span className="text-indigo-600 font-bold">Q.</span>
                              {faq.question}
                            </span>
                            <ChevronRight
                              size={18}
                              className={`text-slate-400 transition-transform duration-300 ${expandedFaq === i ? 'rotate-90' : ''}`}
                            />
                          </button>
                          <AnimatePresence>
                            {expandedFaq === i && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="border-t border-slate-100"
                              >
                                <div className="p-5 bg-slate-50/50">
                                  <p className="text-slate-600 leading-relaxed pl-6">
                                    {faq.answer}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </div>
                  </motion.section>
                )}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm"
              >
                <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Clock size={40} className="text-indigo-600" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 mb-3">Coming Soon</h2>
                <p className="text-slate-500 max-w-md mx-auto mb-8">
                  We're preparing comprehensive details for {service.title}. Speak with our experts for immediate guidance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/consultation"
                    className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all"
                  >
                    Free Consultation
                  </Link>
                  <Link
                    href="/contact"
                    className="bg-slate-100 text-slate-700 px-8 py-3 rounded-xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Contact Support
                  </Link>
                </div>
              </motion.div>
            )}
          </main>

          {/* Right Sidebar - CTA */}
          <aside className="lg:w-96 mt-12 lg:mt-0">
            <div className="sticky top-32">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl -mr-20 -mt-20" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-600/20 rounded-full blur-3xl -ml-16 -mb-16" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-6">
                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                    Limited Time Offer
                  </div>

                  <h3 className="text-2xl font-bold mb-2">Get Started Today</h3>
                  <p className="text-slate-300 text-sm mb-6">
                    Professional compliance at your fingertips
                  </p>

                  {service.price !== undefined && (
                    <div className="mb-6 bg-white/5 rounded-xl p-4 flex justify-between items-center border border-white/10">
                      <span className="text-slate-300 font-medium text-sm">Service Fee</span>
                      <div>
                        <span className="text-2xl font-black text-white">₹{service.price}</span>
                        <span className="text-slate-400 text-xs ml-1">+ GST</span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {service.btn && (
                      <a
                        href={service.btn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all"
                      >
                        Pay Now <ExternalLink size={14} />
                      </a>
                    )}

                    <a
                      href="https://wa.me/918144414507"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-white/5 border border-white/10 text-white py-3 rounded-xl font-bold hover:bg-white/10 transition-all"
                    >
                      <MessageCircle size={18} className="text-green-400" />
                      WhatsApp Expert
                    </a>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-center gap-4 text-xs text-slate-400">
                    <div className="flex items-center gap-1">
                      <ShieldCheck size={12} />
                      <span>Secure</span>
                    </div>
                    <div className="w-1 h-1 bg-slate-500 rounded-full" />
                    <div className="flex items-center gap-1">
                                            <LockIcon size={12} />

                      <span>Confidential</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

// Missing Lock icon component
const Lock = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);