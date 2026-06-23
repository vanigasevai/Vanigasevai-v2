'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Calendar, Clock, CheckCircle2, Phone, Mail, User } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
});

type FormData = z.infer<typeof formSchema>;

export default function Consultation() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    console.log('Form Data:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="pt-40 pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center bg-white p-12 rounded-3xl shadow-xl border border-slate-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Consultation Booked!</h1>
          <p className="text-slate-600 mb-10">
            Thank you for reaching out. One of our experts will contact you shortly to confirm your appointment.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-all"
          >
            Book Another Consultation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Book a Free Consultation</h1>
            <p className="text-lg text-slate-300">
              Speak with our expert Chartered Accountants and Legal Advisors to get professional guidance for your business.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:gap-16">
            <div className="lg:w-1/2 mb-16 lg:mb-0">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Why Consult with Us?</h2>
              <div className="space-y-8">
                {[
                  { title: 'Expert Guidance', desc: 'Get advice from professionals with 15+ years of experience.', icon: <User size={24} /> },
                  { title: 'Tailored Solutions', desc: 'We provide solutions specific to your business needs and goals.', icon: <Calendar size={24} /> },
                  { title: 'Compliance Roadmap', desc: 'Understand all the legal and tax requirements for your startup.', icon: <Clock size={24} /> },
                ].map((item, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="shrink-0 w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-slate-50 rounded-3xl border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-4">Direct Contact</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-slate-600">
                    <Phone size={20} className="text-indigo-600" />
                    <span>+91 81444 14507</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-600">
                    <Mail size={20} className="text-indigo-600" />
                    <span>consult@vanigasevai.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Consultation Form</h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                      <input
                        {...register('name')}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-indigo-500 outline-none transition-all`}
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <input
                        {...register('phone')}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-indigo-500 outline-none transition-all`}
                        placeholder="+91 81444 14507"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input
                      {...register('email')}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-indigo-500 outline-none transition-all`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Service Required</label>
                    <select
                      {...register('service')}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.service ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white`}
                    >
                      <option value="">Select a service</option>
                      <option value="business-registration">Business Registration</option>
                      <option value="taxation">Taxation & GST</option>
                      <option value="legal">Legal Documentation</option>
                      <option value="ip">Intellectual Property</option>
                      <option value="accounting">Accounting & Audit</option>
                      <option value="other">Other Advisory</option>
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Preferred Date</label>
                    <input
                      type="date"
                      {...register('preferredDate')}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.preferredDate ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-indigo-500 outline-none transition-all`}
                    />
                    {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-indigo-500 outline-none transition-all`}
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-70"
                  >
                    {isSubmitting ? 'Booking...' : 'Book Free Consultation'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
