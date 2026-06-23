'use client';

import React from 'react';
import Link from 'next/link';
import { SERVICE_CATEGORIES, SERVICES } from '@/lib/data';
import ServiceCard from '@/components/ServiceCard';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-indigo-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Our Services</h1>
            <p className="text-lg text-indigo-100 leading-relaxed">
              Vanigasevai provides comprehensive services covering business registrations, taxation, compliance, intellectual property, legal documentation, and financial advisory.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICE_CATEGORIES.map((category) => {
              const categoryServices = SERVICES.filter(s => s.category === category.id);
              return (
                <div key={category.id} className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:border-indigo-200 transition-all">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{category.title}</h3>
                  <ul className="space-y-3 mb-8">
                    {categoryServices.length > 0 ? (
                      categoryServices.map(service => (
                        <li key={service.id} className="flex items-center text-slate-600 text-sm">
                          <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-3"></span>
                          {service.title}
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-400 text-sm italic">More services coming soon...</li>
                    )}
                  </ul>
                  <Link 
                    href={`/services/${category.id}`}
                    className="inline-flex items-center text-indigo-600 font-bold text-sm hover:underline"
                  >
                    Explore Category <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Services List */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">All Featured Services</h2>
            <p className="text-slate-600">Quick access to our most requested professional solutions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
