"use client";

import React, { useState } from "react";
import { Phone, MessageCircle, Menu, X, HomeIcon } from "lucide-react";
import Image from "next/image";

export default function Head() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
                     <div className="relative">
                            <h1 className="text-4xl font-bold tracking-wider">SAYA</h1>
                            {/* <p className="text-[0.6rem] tracking-[0.2em] uppercase text-black absolute -bottom-3 left-0 w-full text-center">
                                Relationships Forever
                            </p> */}
                            <div className="h-0.5 w-12 bg-orange-500 absolute top-1/2 left-1/2 -translate-x-1/2 mt-1"></div>
                        </div>

                    <div className="hidden md:flex items-center gap-6">
                        <a href="#projects">Our Project</a>
                        <a href="#story">Our Story</a>

                        <div className="flex gap-4">
                            <div className="border rounded-full p-2">
                                <Phone size={20} />
                            </div>
                            <div className="border rounded-full p-2">
                                <MessageCircle size={20} />
                            </div>
                        </div>
                    </div>

                    <button onClick={() => setOpen(true)} className="md:hidden">
                        <Menu size={28} />
                    </button>
                </div>
            </header>

            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-40"
                    onClick={() => setOpen(false)}
                />
            )}

            <div
                className={`fixed top-0 right-0 h-full w-72 bg-white z-50 shadow-xl transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                <div className="flex justify-end p-4">
                    <button onClick={() => setOpen(false)}>
                        <X size={28} />
                    </button>
                </div>

                <div className="flex flex-col gap-6 px-6 mt-4">
                    <a
                        href="#projects"
                        onClick={() => setOpen(false)}
                        className="text-lg font-medium"
                    >
                        Our Project
                    </a>

                    <a
                        href="#story"
                        onClick={() => setOpen(false)}
                        className="text-lg font-medium"
                    >
                        Our Story
                    </a>

                    <div className="flex gap-4 pt-6">
                        <div className="border rounded-full p-3">
                            <Phone size={20} />
                        </div>
                        <div className="border rounded-full p-3">
                            <MessageCircle size={20} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
