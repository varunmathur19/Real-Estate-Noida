"use client";
import React from "react";
import Link from "next/link";
import {
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    Youtube,
    ArrowUp,
    Star,
} from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="w-full bg-[#1e2746] text-white pt-12 pb-6 relative font-sans">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center justify-between border-b border-gray-600 pb-10 gap-8">
                    <div className="flex-shrink-0">
                        <div className="relative">
                            <h1 className="text-4xl font-bold tracking-wider">
                                SAYA
                            </h1>
                            {/* <p className="text-[0.6rem] tracking-[0.2em] uppercase text-gray-300 absolute -bottom-3 left-0 w-full text-center">
                                Relationships Forever
                            </p> */}
                            <div className="h-0.5 w-12 bg-orange-500 absolute top-1/2 left-1/2 -translate-x-1/2 mt-1"></div>
                        </div>
                    </div>

                    <div className="text-center">
                        <h2 className="text-2xl md:text-3xl font-bold">
                            Say Hello To What's Next
                        </h2>
                    </div>

                    <div className="flex flex-col items-center lg:items-end gap-3">
                        <button className="bg-white text-[#1e2746] px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors">
                            Schedule a call
                            <span className="w-2 h-2 bg-[#1e2746] rounded-full"></span>
                        </button>
                        <a
                            href="mailto:contact@sayahomes.in"
                            className="text-lg font-medium hover:text-orange-400 transition-colors"
                        >
                            contact@sayahomes.in
                        </a>
                    </div>

                    {/* Scroll to Top (absolute or flex) - Placing relative to container for desktop, centered for mobile */}
                    {/* <button
                        onClick={scrollToTop}
                        className="hidden lg:flex w-12 h-12 bg-orange-500 items-center justify-center rounded-md absolute right-0 top-0 hover:bg-orange-600 transition-colors shadow-lg"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-6 h-6 text-white" />
                    </button> */}
                </div>

                {/* Main Links Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-12">
                    {/* Column 1: About Us */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-bold text-sm tracking-wider uppercase mb-2">
                            About Us
                        </h3>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Overview
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Vision & Mission
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Meet the Founder
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Customer Relationship
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Partnerships
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Appreciation Letter
                        </Link>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="font-bold text-sm tracking-wider uppercase mb-2">
                            Projects
                        </h3>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Residential
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Commercial
                        </Link>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="font-bold text-sm tracking-wider uppercase mb-2">
                            Media
                        </h3>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            In The Media
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Awards & Recognition
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Events
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Blogs
                        </Link>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h3 className="font-bold text-sm tracking-wider uppercase mb-2">
                            Quick Links
                        </h3>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            NRI Corner
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Customer Support
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Careers
                        </Link>
                        <Link
                            href="#"
                            className="text-gray-300 hover:text-orange-400 text-sm transition-colors"
                        >
                            Contact Us
                        </Link>
                    </div>

                    <div className="col-span-2 lg:col-span-1 lg:ml-auto">
                        <div className="bg-white rounded-2xl p-6 text-gray-800 shadow-xl w-full max-w-xs mx-auto lg:mx-0">
                            <div className="flex items-center gap-3 mb-6 bg-gray-50 p-2 rounded-full pr-6 shadow-sm">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                                    <span className="text-xl font-bold text-blue-500">
                                        G
                                    </span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs text-gray-500">
                                        Google reviews
                                    </span>
                                    <div className="flex items-center gap-1">
                                        <span className="font-bold text-sm">
                                            4.8
                                        </span>
                                        <div className="flex text-yellow-400 text-xs">
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                                <a
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
                                >
                                    <Facebook className="w-4 h-4" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
                                >
                                    <Twitter className="w-4 h-4" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
                                >
                                    <Linkedin className="w-4 h-4" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
                                >
                                    <Instagram className="w-4 h-4" />
                                </a>
                                <a
                                    href="#"
                                    className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
                                >
                                    <Youtube className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-600 pt-8 text-center">
                    <p className="text-gray-400 text-xs md:text-sm">
                        &copy; 2026 sayahomes. All rights reserved. digital
                        media planned by Ritz Media World
                    </p>
                </div>
            </div>
        </footer>
    );
}
