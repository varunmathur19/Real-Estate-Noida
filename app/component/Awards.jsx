"use client";
import React from "react";

export default function Awards() {
    return (
        <section className="w-full bg-gray-900 py-16 text-white">
            <div className="max-w-7xl mx-auto px-6 text-center">
             
                <h2 className="text-3xl font-bold mb-10">
                    Recognized For Excellence
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition transform">
                        <div className="w-full h-64 md:h-72 relative">
                            <img
                                src="https://t3.ftcdn.net/jpg/04/14/13/82/360_F_414138271_tPEK5Cxpl7fg3dZdw5n6o62H795bPXT9.jpg"
                                alt="Excellence in Prime Commercial Project"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg mb-2">
                                Excellence in Prime Commercial Project
                            </h3>
                            <p className="text-gray-400 text-sm mb-1">
                                Times Realty & Infrastructure Conclave 2024
                            </p>
                            <span className="text-orange-400 font-medium">
                                Saya Piazza
                            </span>
                        </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition transform">
                        <div className="w-full h-64 md:h-72 relative">
                            <img
                                src="https://therealtytoday.com/media/Green_real_estate__The_realty_today_RH8D2rO_j1UjrTZ_ZsPJAin_BKCozCQ.jpg"
                                alt="Excellence in Environmental Friendly Project"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg mb-2">
                                Excellence in Environmental Friendly Project
                            </h3>
                            <p className="text-gray-400 text-sm mb-1">
                                Times Realty & Infrastructure Conclave 2024
                            </p>
                            <span className="text-orange-400 font-medium">
                                Saya Piazza
                            </span>
                        </div>
                    </div>

                    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition transform">
                        <div className="w-full h-64 md:h-72 relative">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL_RANfCtuYMSTAmhezaS5sYxbe2VtauxKxQ&s"
                                alt="Excellence in Quality Construction"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg mb-2">
                                Excellence in Quality Construction
                            </h3>
                            <p className="text-gray-400 text-sm mb-1">
                                ET Now Realty Conclave 2024
                            </p>
                            <span className="text-orange-400 font-medium">
                                Saya Gold Avenue
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
