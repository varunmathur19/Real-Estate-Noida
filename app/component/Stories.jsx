"use client";
import React from 'react';
import Image from 'next/image';

const stories = [
  {
    id: 1,
    logo: "https://placehold.co/120x40/transparent/orange?text=Realty+",
    title: "Saya Group Clears Rs 1,500 Cr Debt, Signals Debt-Free Growth Across NCR",
    description: "Saya Group Has Successfully Cleared Rs 1,500 Crore Of Debt Over Five Years, Marking A Major Milestone In Financial Discipline And Strategic Growth.",
  },
  {
    id: 2,
    logo: "https://placehold.co/120x40/transparent/red?text=ET+Realty",
    title: "Saya Group Clears Rs 1,500 Cr Debt, Signals Debt-Free Growth Across NCR",
    description: "Saya Group Has Successfully Cleared Rs 1,500 Crore Of Debt Over Five Years, Marking A Major Milestone In Financial Discipline And Strategic Growth.",
  },
  {
    id: 3,
    logo: "https://placehold.co/120x40/transparent/black?text=FINANCE",
    title: "Saya Group Clears Rs 1,500 Cr Debt, Signals Debt-Free Growth Across NCR",
    description: "Saya Group Has Successfully Cleared Rs 1,500 Crore Of Debt Over Five Years, Marking A Major Milestone In Financial Discipline And Strategic Growth.",
  }
];

export default function Stories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            Stories Of Building And Belonging
          </h2>
          <a href="#" className="mt-4 md:mt-0 px-6 py-2 bg-[#1a1b2e] text-white rounded-full text-sm font-medium flex items-center gap-2 hover:bg-opacity-90 transition-all">
            View all
            <div className="w-2 h-2 rounded-full bg-white/30"></div>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div key={story.id} className="bg-[#F5F5F5] rounded-3xl p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="h-16 flex items-center mb-6">
                <Image
                  src=""
                  alt="Publication Logo"
                  width={150}
                  height={50}
                  className="object-contain object-left h-full w-auto"
                />
              </div>

              <div className="flex gap-4 mb-6">
                <div className="w-1 bg-[#D97706] shrink-0 rounded-full"></div>
                <h3 className="text-lg font-bold text-[#333] leading-snug">
                  <span className="text-[#D97706]">Saya Group</span> {story.title.replace("Saya Group ", "")}
                </h3>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                {story.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
