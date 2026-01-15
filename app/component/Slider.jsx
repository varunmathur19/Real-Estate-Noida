"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const slides = [
    {
        id: "01",
        title: "Saya South X",
        location: "Greater Noida (West)",
        desc: "Experience modern living in towering apartments designed for comfort and elegance, with world-class amenities and seamless connectivity to the city.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
        id: "02",
        title: "Saya Biztop",
        location: "Noida",
        desc: "Premium commercial spaces that redefine business excellence. Strategically located for maximum visibility and accessibility, making it a hub for success.",
        image: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    },
    {
        id: "03",
        title: "Saya Piazza",
        location: "Greater Noida",
        desc: "Luxury retail and lifestyle destination offering a vibrant shopping experience, fine dining, and entertainment in a beautifully designed environment.",
        image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4",
    },
];

export default function Slider() {
    const [index, setIndex] = useState(0);

    const next = () => {
        setIndex((prev) => (prev + 1) % slides.length);
    };

    const prev = () => {
        setIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

  
    useEffect(() => {
        const interval = setInterval(() => {
            next();
        }, 3000);

        return () => clearInterval(interval); 
    }, []);

    return (
        <section className="w-full py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 relative">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                    {/* LEFT TEXT */}
                    <div className="space-y-4">
                        <span className="text-orange-500 font-semibold text-sm"></span>
                        <h2 className="text-4xl font-semibold">
                            {slides[index].title}
                        </h2>
                        <p className="text-lg text-gray-600">
                            {slides[index].location}
                        </p>
                        <p className="text-gray-600 text-sm max-w-sm">
                            {slides[index].desc}
                        </p>
                    </div>

                    
                    <div className="lg:col-span-2 relative">
                        <div className="rounded-[28px] overflow-hidden shadow-xl">
                            <img
                                src={slides[index].image}
                                alt={slides[index].title}
                                className="w-full h-[420px] object-cover transition-all duration-500"
                            />
                        </div>

                       
                        <button
                            onClick={prev}
                            className="absolute top-1/2 -left-5 bg-white p-2 rounded-full shadow"
                        >
                            <ChevronLeft />
                        </button>

                        <button
                            onClick={next}
                            className="absolute top-1/2 -right-5 bg-white p-2 rounded-full shadow"
                        >
                            <ChevronRight />
                        </button>
                    </div>
                </div>

                <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 flex-col items-center gap-10">
                    {slides.map((slide, i) => (
                        <div
                            key={slide.id}
                            className={`flex items-center gap-4 ${
                                i === index ? "text-black" : "text-gray-300"
                            }`}
                        >
                            <span className="text-3xl font-light">
                                {slide.id}
                            </span>
                            <span className="writing-mode-vertical text-xs tracking-widest rotate-180">
                                {slide.title}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
