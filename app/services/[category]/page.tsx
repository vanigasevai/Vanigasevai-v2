'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICE_CATEGORIES, SERVICES } from '@/lib/data';
import ServiceCard from '@/components/ServiceCard';
import { ArrowLeft } from 'lucide-react';

export default function ServiceCategory() {
  const params = useParams();
  const categoryId = params.category as string;
  
  const category = SERVICE_CATEGORIES.find(c => c.id === categoryId);
  if (!category) {
    notFound();
  }

  const categoryServices = SERVICES.filter(s => s.category === categoryId);

  return (
    <div className="pt-20">
      <section className="bg-slate-50 py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/services" 
            className="inline-flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-6 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Back to All Services
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{category.title}</h1>
        </div>
      </section>

      <section className="py-20 bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categoryServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-2">More Services Coming Soon</h3>
              <p className="text-slate-500">We are currently updating our list of services for this category.</p>
              <Link 
                href="/contact" 
                className="inline-block mt-6 text-indigo-600 font-bold hover:underline"
              >
                Inquire Directly
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
