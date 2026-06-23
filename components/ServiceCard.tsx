import React from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, FileText, ShieldCheck, Calculator, Briefcase, BookOpen } from 'lucide-react';
import { Service } from '@/lib/data';

const iconMap: { [key: string]: React.ElementType } = {
  Building2,
  FileText,
  ShieldCheck,
  Calculator,
  Briefcase,
  BookOpen,
};

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const IconComponent = iconMap[service.icon] || Briefcase;

  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between h-full">
      <div>
        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
          <IconComponent size={28} />
        </div>
        <div className="flex justify-between items-start gap-2 mb-3">
          <h3 className="text-xl font-bold text-slate-900 leading-snug">{service.title}</h3>
          {service.price !== undefined && (
            <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg shrink-0">
              ₹{service.price}
            </span>
          )}
        </div>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {service.description}
        </p>
      </div>
      <div>
        <Link
          href={`/services/${service.category}/${service.id}`}
          className="inline-flex items-center text-indigo-600 font-semibold text-sm hover:text-indigo-700 transition-colors"
        >
          Learn More <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
