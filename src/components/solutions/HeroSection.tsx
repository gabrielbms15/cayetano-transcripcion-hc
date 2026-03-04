import React from "react";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 px-6 md:px-12 overflow-hidden min-h-[85vh] flex flex-col justify-center items-center text-center">
            <Image
                src="/herobackground2.webp"
                alt="Hero Background"
                fill
                className="object-cover pointer-events-none z-0 object-cover opacity-10"
                priority
            />
            <div className="absolute inset-0 tech-grid pointer-events-none z-0"></div>
            <div className="max-w-4xl mx-auto w-full relative z-10 flex flex-col items-center">

                <h1 className="font-heading text-5xl md:text-7xl font-[220] leading-tight tracking-tight text-white mb-6">
                    Transforma tu empresa <br />con Inteligencia Artificial</h1>
                <p className="text-lg text-slate-400 mb-10 font-light leading-relaxed font-mono">
                    &gt; Sistemas multi-agente para automatizar flujos complejos.
                    <br />
                    &gt; Algoritmos predictivos para optimizar procesos.
                    <br />
                    &gt; Desarrollo Web y Móvil adecuado a tus necesidades.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="group relative px-8 py-4 bg-white/5 text-white/80 border border-white/10 rounded-md font-mono font-bold text-sm uppercase tracking-wider backdrop-blur-sm transition-all duration-300 hover:bg-total-dark/40 hover:text-primary">
                        <span className="relative z-10 flex items-center gap-2">
                            Explora nuestras soluciones
                            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                                terminal
                            </span>
                        </span>
                    </button>
                </div>
                <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8 font-mono text-xs text-slate-500 w-full max-w-2xl">
                    <div>
                        <div className="text-white text-xl mb-1">99.99%</div>
                        <div>UPTIME_SLA</div>
                    </div>
                    <div>
                        <div className="text-white text-xl mb-1">500+</div>
                        <div>NODES_ACTIVE</div>
                    </div>
                    <div>
                        <div className="text-white text-xl mb-1">AES-256</div>
                        <div>ENCRYPTED</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
