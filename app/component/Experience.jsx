import React from "react";

export default function Experience() {
    return (
        <section className="w-full bg-white py-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="relative flex items-center">
                        <div className="absolute -left-20 hidden lg:block">
                            <p className="rotate-[-90deg] text-gray-300 tracking-[0.4em] text-sm">
                                25 YEARS OF LEGACY
                            </p>
                        </div>

                        <div className="relative rounded-[32px] overflow-hidden shadow-xl">
                            <img
                                src="https://velocity-property.com/wp-content/uploads/2025/01/360_F_553455893_Gi3bYiZ1gMn7mYAnY0wHM9FdBjNPLRh2.jpg"
                                alt="Experience"
                                className="w-[630px] h-[420px] object-cover  md:w-[650px]"
                            />

                            <div className="absolute inset-0 bg-black/25" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
                                <p className="tracking-[0.35em] text-sm mb-3">
                                    25 YEARS OF
                                </p>
                                <h2 className="font-serif text-6xl tracking-wide">
                                    Expertise
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-12 w-full ">
                        <div>
                            <h3 className="text-4xl font-semibold">5.37+</h3>
                            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                                Mn. Sq. Ft. Delivered <br />
                                (Residential)
                            </p>
                            <div className="mt-4 h-[3px] w-full bg-green-500 rounded"></div>
                        </div>

                        <div>
                            <h3 className="text-4xl font-semibold">2.37+</h3>
                            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                                Mn. Sq. Ft. Nearing Possession <br />
                                (Commercial)
                            </p>
                            <div className="mt-4 h-[3px] w-full bg-orange-400 rounded"></div>
                        </div>

                        <div>
                            <h3 className="text-4xl font-semibold">4,000+</h3>
                            <p className="text-gray-600 text-sm mt-2">
                                Happy Families
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
