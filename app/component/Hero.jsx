import React from "react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-screen w-full">
            <Image
                src="https://wallpapers.com/images/hd/real-estate-modern-white-house-dcxpp5xsw4e7wqgc.jpg"
                alt="Hero Background" width={1920} height={1080}
                className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50"></div>

            <div className="relative z-10 flex h-full items-center justify-center text-center px-4">
                <div>
                    <p className="mb-4 text-sm tracking-[0.35em] text-white/80 uppercase">
                        Unlocking the Door to Your Dreams.
                    </p>

                    <h1 className="font-serif text-white text-6xl md:text-8xl tracking-widest">
                        SAYA
                    </h1>
                </div>
            </div>

            <div className="absolute bottom-6 left-6 z-10 flex items-center gap-3 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white">
                    ↗
                </div>
                <span className="text-sm">Saya Gold Avenue</span>
            </div>

            <div className="absolute bottom-8 right-8 z-10 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-white/40"></span>
                <span className="h-2 w-2 rounded-full bg-white"></span>
                <span className="h-2 w-2 rounded-full bg-white/40"></span>
                <span className="h-2 w-2 rounded-full bg-white/40"></span>
            </div>
        </section>
    );
}
