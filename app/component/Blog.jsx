"use client";
import React from "react";

export default function Blog() {
    return (
        <section className="py-16 px-4 md:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                        Latest Real Estate Stories & Insights
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore the latest trends, projects, and market insights
                        shaping the real estate industry today.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bHV4dXJ5JTIwYnVpbGRpbmd8ZW58MHx8MHx8fDA%3D"
                                alt="Luxury residential building"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="p-6">
                            <p className="text-sm text-gray-500 mb-2">
                                January 12, 2026
                            </p>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                                Realty Today Launches Luxury Residential Project
                                in Delhi NCR
                            </h3>
                            <p className="text-gray-600 mb-5 line-clamp-3">
                                Realty Today unveils its newest luxury
                                residential project offering modern amenities,
                                sustainable designs, and premium living spaces.
                            </p>

                            <a
                                href="#"
                                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                            >
                                Read More
                                <svg
                                    className="ml-2 w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
                                alt="Urban township project"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="p-6">
                            <p className="text-sm text-gray-500 mb-2">
                                February 5, 2026
                            </p>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                                Urban Homes Achieves Full Occupancy in Gurgaon
                                Township
                            </h3>
                            <p className="text-gray-600 mb-5 line-clamp-3">
                                Urban Homes reports 100% occupancy in its new
                                township, highlighting growing demand for
                                well-planned urban residential projects.
                            </p>

                            <a
                                href="#"
                                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                            >
                                Read More
                                <svg
                                    className="ml-2 w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                                src="https://www.urbanrise.in/wp-content/uploads/2023/06/1676023252.jpg"
                                alt="NCR real estate market growth"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        <div className="p-6">
                            <p className="text-sm text-gray-500 mb-2">
                                March 1, 2026
                            </p>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                                NCR Real Estate Market Sees 20% Yearly Growth
                            </h3>
                            <p className="text-gray-600 mb-5 line-clamp-3">
                                Market analysis reveals a 20% growth in NCR real
                                estate driven by residential demand and
                                strategic infrastructure development.
                            </p>

                            <a
                                href="#"
                                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                            >
                                Read More
                                <svg
                                    className="ml-2 w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
