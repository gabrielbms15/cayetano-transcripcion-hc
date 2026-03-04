import React from "react";

export default function SystemArchitecture() {
    return (
        <section className="py-24 px-6 md:px-12 bg-dark-surface relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-bg-glow-silver rounded-full opacity-10 blur-[150px] pointer-events-none"></div>
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <h2 className="font-righteous text-4xl md:text-5xl text-white mb-6">Porque nosotros?</h2>
                    <p className="text-tech-silver/60 max-w-2xl mx-auto font-light">Construimos infraestructua robusta y te acompañaos en su implementación.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="p-8 flex flex-col items-center text-center rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-primary/30 transition-all duration-300 group hover:-translate-y-2 backdrop-blur-sm">
                        <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/5 text-primary shadow-[0_0_15px_rgba(89,255,0,0.15)]">
                            <span className="material-symbols-outlined">shield_lock</span>
                        </div>
                        <h4 className="text-xl text-white mb-3">Sovereign Security</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Bank-grade encryption and SOC 2 Type II compliance with private cloud options.
                        </p>
                    </div>
                    <div className="p-8 flex flex-col items-center text-center rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-primary/30 transition-all duration-300 group hover:-translate-y-2 backdrop-blur-sm">
                        <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/5 text-primary shadow-[0_0_15px_rgba(89,255,0,0.15)]">
                            <span className="material-symbols-outlined">all_inclusive</span>
                        </div>
                        <h4 className="text-xl text-white mb-3">Unified API</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Access our entire suite of models through a single, elegant standard.
                        </p>
                    </div>
                    <div className="p-8 flex flex-col items-center text-center rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-primary/30 transition-all duration-300 group hover:-translate-y-2 backdrop-blur-sm">
                        <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/5 text-primary shadow-[0_0_15px_rgba(89,255,0,0.15)]">
                            <span className="material-symbols-outlined">trending_up</span>
                        </div>
                        <h4 className="text-xl text-white mb-3">Infinite Scale</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Serverless architecture that expands effortlessly with your ambition.
                        </p>
                    </div>
                    <div className="p-8 flex flex-col items-center text-center rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-primary/30 transition-all duration-300 group hover:-translate-y-2 backdrop-blur-sm">
                        <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/5 text-primary shadow-[0_0_15px_rgba(89,255,0,0.15)]">
                            <span className="material-symbols-outlined">psychology_alt</span>
                        </div>
                        <h4 className="text-xl text-white mb-3">Active Learning</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Models that fine-tune themselves on your data for compounding accuracy.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
