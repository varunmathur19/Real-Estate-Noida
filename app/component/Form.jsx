"use client";
import React from "react";

export default function Form() {
    return (
        <section className="relative w-full py-20 lg:py-28 overflow-hidden">
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('https://r3interactive.in/img/photo3.jpg')",
                }}
            >
                <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px]"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                        Got a project?{" "}
                        <span className="text-[#f97316]">Let’s talk!</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
                        We value your privacy and promise to send you only the
                        most important and interesting information.
                    </p>
                </div>

                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl w-full max-w-4xl relative pt-12 mt-4">
                    <div className="absolute -top-5 left-8 bg-white px-4 py-2 rounded-lg shadow-sm">
                        <h3 className="text-xl font-bold text-gray-800">
                            Request a Call Back
                        </h3>
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="flex flex-col">
                                <input
                                    type="text"
                                    placeholder="Name *"
                                    className="bg-gray-50 border border-gray-400 text-gray-900 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block w-full p-4 outline-none"
                                    required
                                />
                            </div>
                            <div className="flex flex-col">
                                <input
                                    type="tel"
                                    placeholder="Phone No *"
                                    className="bg-gray-50 border border-gray-400 text-gray-900 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block w-full p-4 outline-none"
                                    required
                                />
                            </div>
                            <div className="flex flex-col">
                                <input
                                    type="email"
                                    placeholder="Email *"
                                    className="bg-gray-50 border border-gray-400 text-gray-900 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block w-full p-4 outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <textarea
                                rows={4}
                                placeholder="Message"
                                className="bg-gray-50 border border-gray-400 text-gray-900 text-sm rounded-lg focus:ring-orange-500 focus:border-orange-500 block w-full p-4 outline-none resize-none"
                            ></textarea>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="w-full text-white bg-[#f97316] hover:bg-orange-600 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-lg px-5 py-4 text-center transition-all shadow-md hover:shadow-lg"
                            >
                                Get a Call Back
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
