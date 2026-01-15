"use client";
import React from "react";

export default function Highlight() {
    return (
        <section className="w-full bg-white py-16">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-sm font-bold text-gray-900 md:text-3xl">
                        Saya Real Estate Highlights
                    </h2>
                    <button className="bg-indigo-900 text-white px-2 py-2 rounded-full text-sm hover:bg-indigo-800 transition">
                        ENQUIRE NOW
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="col-span-1 md:col-span-2   shadow-xl rounded-xl p-6 flex items-center justify-center">
                        <p className="text-gray-800 text-lg md:text-xl font-semibold leading-snug text-center">
                            Transforming Spaces into Dreams. Invest Today, Live
                            Inspired Tomorrow.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl overflow-hidden shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
                            alt="Modern Apartment"
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-gray-900 font-semibold mb-1">
                                Luxurious Modern Apartments
                            </h3>
                            <p className="text-gray-700 text-sm">
                                Experience elegance and comfort with our
                                state-of-the-art apartments designed for modern
                                living.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl overflow-hidden shadow-xl">
                        <img
                            src="https://vaarivana.com/wp-content/uploads/2023/11/Centric-Villa-Project.jpg.webp"
                            alt="Family Home"
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-gray-900 font-semibold mb-1">
                                Spaces for Every Family
                            </h3>
                            <p className="text-gray-700 text-sm">
                                Comfortable, spacious, and thoughtfully designed
                                homes that grow with your family.
                            </p>
                        </div>
                    </div>

                    <div className="shadow-xl rounded-xl p-6 flex flex-col justify-between">
                        <h3 className="text-gray-900 font-semibold mb-3 text-lg">
                            Prime Locations, Smart Investments
                        </h3>
                        <p className="text-gray-700 text-sm">
                            Our properties are strategically located to ensure
                            maximum growth and lifestyle convenience.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl overflow-hidden shadow-xl">
                        <img
                            src="https://media.istockphoto.com/id/2116690917/photo/familys-listening-to-my-brothers-guitar-skills.jpg?s=612x612&w=0&k=20&c=DlgE_Nb44I4MKJkDAoWhNj5_d7h_At-7T9m5NOkMNU0="
                            alt="Family Home"
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-gray-900 font-semibold mb-1">
                                Spaces for Every Family
                            </h3>
                            <p className="text-gray-700 text-sm">
                                Comfortable, spacious, and thoughtfully designed
                                homes that grow with your family.
                            </p>
                        </div>
                    </div>

                    

                    

                    <div className=" text-white rounded-xl p-6 flex flex-col justify-between border-5 border-black-400 shadow-xl">
                        <h3 className="font-semibold mb-3 text-lg text-black">
                            Invest Today, Reap Tomorrow
                        </h3>
                        <p className="text-sm text-gray-600">
                            Real estate is more than a property – it’s your
                            future. Let us help you make the smartest
                            investment.
                        </p>
                    </div>
                    <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white rounded-xl p-6 flex flex-col justify-between">
                        <h3 className="font-semibold mb-3 text-lg">
                            Invest Today, Reap Tomorrow
                        </h3>
                        <p className="text-sm">
                            Real estate is more than a property – it’s your
                            future. Let us help you make the smartest
                            investment.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
