"use client";
import React from "react";

export default function Success() {
    return (
        <section className="relative w-full h-[500px] overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <iframe
                    className="w-full h-full object-cover"
                    src="https://www.youtube.com/embed/4jnzf1yj48M?autoplay=1&mute=1&loop=1&playlist=4jnzf1yj48M&controls=0&showinfo=0&modestbranding=1"
                    title="Project Success Stories"
                    frameBorder="0"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                ></iframe>
                <div className="absolute inset-0 bg-black/40"></div>{" "}
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                    Project Success Stories
                </h2>
                <button className="w-16 h-16 flex items-center justify-center bg-white text-black rounded-full">
                    ▶
                </button>
            </div>
        </section>
    );
}
