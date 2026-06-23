'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BLOG_POSTS = [
  {
    id: 1,
    title: 'GST Updates 2024: What Every Small Business Needs to Know',
    excerpt: 'Stay ahead of the curve with the latest changes in GST regulations and how they impact your business operations.',
    date: 'March 10, 2024',
    author: 'CA Rajesh Kumar',
    category: 'GST & Taxation',
    image: 'https://picsum.photos/seed/tax/600/400',
  },
  {
    id: 2,
    title: 'Top 5 Legal Structures for Startups in India',
    excerpt: 'Choosing the right legal structure is crucial for your startup\'s future. We compare Private Limited, LLP, and OPC.',
    date: 'March 5, 2024',
    author: 'Adv. Meera S.',
    category: 'Startup Guide',
    image: 'https://picsum.photos/seed/startup/600/400',
  },
  {
    id: 3,
    title: 'How to Protect Your Brand with Trademark Registration',
    excerpt: 'Learn the step-by-step process of trademark registration and why it\'s the most important asset for your brand.',
    date: 'February 28, 2024',
    author: 'Suresh V.',
    category: 'Intellectual Property',
    image: 'https://picsum.photos/seed/brand/600/400',
  },
];

export default function Blog() {
  return (
    <div className="pt-20">
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Vanigasevai Blog</h1>
            <p className="text-lg text-slate-600">
              Insights, updates, and expert advice on business, taxation, and legal compliance in India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                <div className="relative h-56 w-full">
                  <Image 
                    src={post.image} 
                    alt={post.title} 
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      {post.author}
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <Link 
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-indigo-600 font-bold text-sm hover:underline"
                  >
                    Read More <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="bg-white text-slate-900 border border-slate-200 px-8 py-3 rounded-full font-bold hover:bg-slate-50 transition-all">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Subscribe to Our Newsletter</h2>
            <p className="text-indigo-100 mb-10">
              Get the latest compliance updates and business tips delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-full bg-white text-slate-900 outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
