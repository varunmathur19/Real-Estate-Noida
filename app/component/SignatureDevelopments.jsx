"use client";
import React, { useState } from "react";

export default function SignatureDevelopments() {
    const [selected, setSelected] = useState("Residential");
    const [isOpen, setIsOpen] = useState(false);

    const content = {
        Residential: {
            heading: "Our Signature Residential Developments",
            text: `Discover homes that combine modern design, comfort, and luxury. 
                   Each residential project offers world-class amenities, prime locations, 
                   and thoughtfully crafted spaces to elevate your everyday living experience.`,
            detail: `Our residential developments focus on creating spaces where families and individuals 
                     can thrive. From modern high-rise apartments to luxury villas, every property is designed 
                     with attention to detail, sustainable living solutions, and amenities such as 
                     swimming pools, gyms, landscaped gardens, and 24/7 security. These homes offer the 
                     perfect blend of comfort, style, and convenience in prime locations.`,
        },
        Commercial: {
            heading: "Our Signature Commercial Developments",
            text: `Explore premium commercial spaces designed for business growth and success. 
                   Strategically located with iconic architecture, these developments provide 
                   unmatched visibility, convenience, and an environment that inspires productivity.`,
            detail: `Our commercial projects are tailored to elevate business experiences. 
                     With modern office spaces, retail complexes, and mixed-use developments, 
                     each project ensures maximum visibility, accessibility, and operational efficiency. 
                     Iconic designs and thoughtfully planned layouts provide businesses with 
                     a professional environment that attracts clients and drives growth.`,
        },
    };

    return (
        <section className="w-full bg-white py-14">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
                    <div className="max-w-3xl">
                        <h2 className="text-3xl font-semibold text-gray-900">
                            {content[selected].heading}
                        </h2>

                        <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                            {content[selected].text}
                        </p>

                        <div className="mt-6 flex items-center gap-4">
                            <button
                                onClick={() => setSelected("Residential")}
                                className={`px-6 py-2 rounded-full text-sm transition ${
                                    selected === "Residential"
                                        ? "bg-orange-400 text-white"
                                        : "border text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                Residential
                            </button>

                            <button
                                onClick={() => setSelected("Commercial")}
                                className={`px-6 py-2 rounded-full text-sm transition ${
                                    selected === "Commercial"
                                        ? "bg-orange-400 text-white"
                                        : "border text-gray-600 hover:bg-gray-100"
                                }`}
                            >
                                Commercial
                            </button>
                        </div>
                    </div>

                    <div>
                        <button
                            onClick={() => setIsOpen(true)}
                            className="flex items-center gap-4 rounded-full bg-indigo-900 px-7 py-3 text-white text-sm hover:bg-indigo-800 transition"
                        >
                            Read More
                            <span className="w-2 h-2 bg-white rounded-full"></span>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
                    <div className="bg-white rounded-xl max-w-2xl w-full p-6 relative shadow-lg overflow-y-auto max-h-[90vh]">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-lg font-bold"
                        >
                            ✕
                        </button>

                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            {content[selected].heading}
                        </h3>

                        <p className="text-gray-700 mb-4 leading-relaxed">
                            {content[selected].detail}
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
