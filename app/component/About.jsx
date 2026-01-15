"use client";
import React, { useState } from "react";

export default function About() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="w-full bg-white py-16">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    <div>
                        <span className="inline-block mb-3 text-sm text-orange-500 font-medium">
                            About Saya Group
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
                            Elevating Lifestyles <br />
                            With Exceptional Real Estate <br />
                            Solutions
                        </h2>
                    </div>

                    <div>
                        <p className="text-gray-600 leading-relaxed">
                            Saya Group, established 25 years ago, is a
                            trailblazer in the real estate industry with a
                            strong presence in the Delhi NCR region. Known for
                            pioneering luxury residential and commercial
                            developments, Saya Group began with the development
                            of low-rise floors and luxury villas, and soon
                            expanded into high-rise luxury homes and commercial
                            projects.
                        </p>

                        <button
                            onClick={() => setIsOpen(true)}
                            className="mt-6 inline-flex items-center gap-3 rounded-full bg-indigo-900 px-6 py-3 text-white text-sm hover:bg-indigo-800 transition"
                        >
                            Read More
                            <span className="w-2 h-2 bg-white rounded-full"></span>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-xl max-w-xl mx-4 p-6 relative shadow-lg">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-900"
                        >
                            ✕
                        </button>

                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            About Saya Group
                        </h3>

                        <p className="text-gray-700 mb-4 leading-relaxed">
                            Saya Group has been shaping the skyline of Delhi NCR
                            for over 25 years. With a legacy of excellence, the
                            group specializes in crafting luxury residential
                            spaces, premium villas, and high-rise commercial
                            projects. Every development is designed with modern
                            architecture, sustainability, and lifestyle in mind.
                        </p>

                        <p className="text-gray-700 mb-4 leading-relaxed">
                            Our projects focus on providing world-class
                            amenities, strategic locations, and unmatched
                            quality, ensuring that both residents and businesses
                            experience comfort, convenience, and long-term
                            value. At Saya Group, we don’t just build
                            properties; we create lifestyles.
                        </p>

                        <button
                            onClick={() => setIsOpen(false)}
                            className="mt-4 rounded-full bg-indigo-900 px-6 py-2 text-white text-sm hover:bg-indigo-800 transition"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
