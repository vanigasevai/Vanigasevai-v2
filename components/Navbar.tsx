'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavItem {
  name: string;
  description: string;
  href?: string;
  links?: { name: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [

  {
    name: 'REGISTRATIONS',
    description: 'Launch and license your business with our expert registration and government licensing services.',
    links: [
      { name: 'Private Limited Company', href: '/services/business-registration/pvt-ltd-registration' },
      { name: 'One Person Company (OPC)', href: '/services/business-registration/opc-registration' },
      { name: 'LLP Registration', href: '/services/business-registration/llp-registration' },
      { name: 'Partnership Firm', href: '/services/business-registration/partnership-firm' },
      { name: 'Sole Proprietorship', href: '/services/business-registration/sole-proprietorship' },
      { name: 'MSME / Udyam Registration', href: '/services/government-licenses/msme-registration' },
      { name: 'Import Export Code (IEC)', href: '/services/government-licenses/iec-code' },
      { name: 'FSSAI License', href: '/services/government-licenses/fssai-license' },
      { name: 'Shop & Establishment', href: '/services/government-licenses/shop-establishment' },
      { name: 'Startup India Registration', href: '/services/business-registration/startup-india-registration' },
    ]
  },
  {
    name: 'TAX & ACCOUNTS',
    description: 'Comprehensive taxation, accounting, and auditing solutions for businesses and individuals.',
    links: [
      { name: 'GST Registration', href: '/services/taxation/gst-registration' },
      { name: 'GST Return Filing', href: '/services/taxation/gst-return-filing' },
      { name: 'GST Annual Return', href: '/services/taxation/gst-annual-return' },
      { name: 'Income Tax Return', href: '/services/taxation/income-tax-filing' },
      { name: 'TDS Return Filing', href: '/services/taxation/tds-return-filing' },
      { name: 'Tax Notice Handling', href: '/services/taxation/tax-notice-handling' },
      { name: 'Accounting & Bookkeeping', href: '/services/accounting/accounting-services' },
      { name: 'Statutory Audit', href: '/services/auditing/statutory-audit' },
      { name: 'Tax Audit (Sec 44AB)', href: '/services/auditing/tax-audit' },
      { name: 'GST Audit', href: '/services/auditing/gst-audit' },
    ]
  },
  {
    name: 'LEGAL & IP',
    description: 'Protect your intellectual property and handle legal documentation and litigation with ease.',
    links: [
      { name: 'Trademark Registration', href: '/services/intellectual-property/trademark-registration' },
      { name: 'Trademark Objection Reply', href: '/services/intellectual-property/trademark-objection' },
      { name: 'Copyright Registration', href: '/services/intellectual-property/copyright-registration' },
      { name: 'Patent Filing', href: '/services/intellectual-property/patent-filing' },
      { name: 'Legal Notice Drafting', href: '/services/legal-documentation/legal-notice' },
      { name: 'NDA Drafting', href: '/services/legal-documentation/nda-drafting' },
      { name: 'Civil Case Filing', href: '/services/litigation/civil-case' },
      { name: 'Debt Recovery', href: '/services/litigation/debt-recovery' },
      { name: 'Property Verification', href: '/services/property-legal/property-verification' },
      { name: 'Family Legal Services', href: '/services/family-legal/divorce-filing' },
    ]
  },
  {
    name: 'COMPLIANCE & HR',
    description: 'Ensure your business stays compliant with ROC, Labour laws, and HR regulations.',
    links: [
      { name: 'ROC Compliance', href: '/services/compliance/roc-compliance' },
      { name: 'Annual Compliance', href: '/services/compliance/annual-compliance' },
      { name: 'Director KYC Filing', href: '/services/compliance/director-kyc' },
      { name: 'Company Annual Returns', href: '/services/compliance/annual-compliance' },
      { name: 'PF & ESI Registration', href: '/services/hr-labour-compliance/pf-esi-registration' },
      { name: 'Labour Law Compliance', href: '/services/hr-labour-compliance/labour-law' },
      { name: 'Payroll Processing', href: '/services/hr-labour-compliance/payroll' },
      { name: 'HR Policy Drafting', href: '/services/hr-labour-compliance/labour-law' },
    ]
  },
  {
    name: 'ADVISORY',
    description: 'Strategic advisory and professional certifications to help your business scale.',
    links: [
      { name: 'Expert Advisory Overview', href: '/advisory' },
      { name: 'Business Financial Planning', href: '/services/business-advisory/business-planning' },
      { name: 'Startup Structuring', href: '/services/startup-investor/startup-structuring' },
      { name: 'Investor Due Diligence', href: '/services/startup-investor/investor-due-diligence' },
      { name: 'Net Worth Certificate', href: '/services/certifications/net-worth-certificate' },
      { name: 'Turnover Certificate', href: '/services/certifications/turnover-certificate' },
      { name: 'Project Report', href: '/services/certifications/project-report' },
      { name: 'Loan Documentation', href: '/services/certifications/net-worth-certificate' },
      { name: 'Business Valuation', href: '/services/business-advisory/business-planning' },
      { name: 'CA Consultation', href: '/services/online-consultation/ca-consultation' },
      { name: 'Lawyer Consultation', href: '/services/online-consultation/lawyer-consultation' },
      { name: 'Business Advisory Call', href: '/services/online-consultation/advisory-call' },
      { name: 'Document Review', href: '/services/online-consultation/ca-consultation' },
      { name: 'Compliance Consultation', href: '/services/online-consultation/advisory-call' },
    ]
  },
  {
    name: 'ABOUT US',
    description: 'Learn more about Vanigasevai and connect with our team.',
    links: [
      { name: 'Our Story', href: '/about' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact Us', href: '/contact' },
    ]
  }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [logoError, setLogoError] = useState(false);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const toggleMobileCategory = (name: string) => {
    setExpandedMobileCategory(expandedMobileCategory === name ? null : name);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled || activeMenu || isOpen ? 'bg-white shadow-md' : 'bg-transparent'} ${scrolled ? 'py-2' : 'py-4'}`}
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center" onClick={() => setIsOpen(false)}>
            {!logoError ? (
              <div className="relative h-12 w-48 transition-transform hover:scale-105 duration-300">
                <Image
                  src="/images/logo.png"
                  alt="Vanigasevai Logo"
                  fill
                  className="object-contain"
                  priority
                  onError={() => {
                    console.error("Logo failed to load");
                    setLogoError(true);
                  }}
                />
              </div>
            ) : (
              <div className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-200 group-hover:bg-indigo-700 transition-colors">
                  V
                </div>
                <span className="text-2xl font-black tracking-tighter text-slate-900 group-hover:text-indigo-600 transition-colors">
                  VANIGA<span className="text-indigo-600 group-hover:text-indigo-700">SEVAI</span>
                </span>
              </div>
            )}
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.links ? handleMouseEnter(item.name) : undefined}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-1 px-4 py-2 text-[13px] font-bold tracking-wider transition-colors hover:text-indigo-500 ${scrolled ? 'text-slate-700' : 'text-slate-800'}`}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <button
                    className={`flex items-center space-x-1 px-4 py-2 text-[13px] font-bold tracking-wider transition-colors hover:text-indigo-500 ${activeMenu === item.name ? 'text-indigo-500' : scrolled ? 'text-slate-700' : 'text-slate-800'}`}
                  >
                    <span>{item.name}</span>
                    {activeMenu === item.name ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                )}
              </div>
            ))}

            <div className="pl-4">
              <Link
                href="https://nasobit.cloud/"
                className="bg-green-500 text-white px-6 py-2.5 rounded-full text-[13px] font-bold hover:bg-green-600 transition-all shadow-lg shadow-green-100"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled || isOpen ? 'text-slate-700' : 'text-slate-800'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menu Desktop */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl overflow-hidden hidden lg:block"
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="flex gap-12">
                {/* Left Side: Description */}
                <div className="w-1/3 pr-12 border-r border-slate-100">
                  <h3 className="text-[11px] font-bold text-slate-400 tracking-[0.15em] uppercase mb-6">
                    {activeMenu}
                  </h3>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    {NAV_ITEMS.find(i => i.name === activeMenu)?.description}
                  </p>
                </div>

                {/* Right Side: Links */}
                <div className="w-2/3">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    {NAV_ITEMS.find(i => i.name === activeMenu)?.links?.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="text-base font-bold text-slate-800 hover:text-indigo-500 transition-colors py-1"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 top-[60px] bg-white z-40 flex flex-col h-[calc(100vh-60px)]"
          >
            <div className="flex-1 overflow-y-auto px-6 py-8">
              <div className="space-y-4">
                {NAV_ITEMS.map((item) => (
                  <div key={item.name} className="border-b border-slate-100 pb-4">
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block text-lg font-bold text-slate-800 tracking-tight py-2"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <>
                        <button
                          onClick={() => toggleMobileCategory(item.name)}
                          className="flex justify-between items-center w-full text-left py-2"
                        >
                          <span className="text-lg font-bold text-slate-800 tracking-tight">
                            {item.name}
                          </span>
                          <motion.div
                            animate={{ rotate: expandedMobileCategory === item.name ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown size={20} className="text-slate-400" />
                          </motion.div>
                        </button>

                        <AnimatePresence>
                          {expandedMobileCategory === item.name && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <div className="pt-2 pb-4 space-y-3 pl-2">
                                {item.links?.map((link) => (
                                  <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-slate-600 font-medium hover:text-indigo-500 transition-colors"
                                  >
                                    {link.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12 space-y-6">
                {/* <Link
                  href="https://nasobit.cloud/"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-green-500 text-white py-4 rounded-xl text-lg font-bold hover:bg-green-600 shadow-lg shadow-green-100 transition-all"
                >
                  Login to Portal
                </Link> */}

                <div className="pt-8 border-t border-slate-100">
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Contact Us</h4>
                  <div className="space-y-4">
                    <p className="text-slate-600 font-medium flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-indigo-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                      </span>
                      +91 81444 14507
                    </p>
                    <p className="text-slate-600 font-medium flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-indigo-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      </span>
                      contact@vanigasevai.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
