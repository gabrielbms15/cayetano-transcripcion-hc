import React from "react";

export default function VisionConsole() {
    return (
        <div className="relative z-10 flex-1 flex flex-col justify-center py-6 lg:py-10 min-h-screen bg-background-base text-gray-200">
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#09090b] to-[#020617]"></div>
                <div className="absolute inset-0 moving-grid opacity-30 mask-radial"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-60"></div>
            </div>

            <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start h-full">
                <div className="lg:col-span-3 flex flex-col gap-6 pt-4">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-4xl font-bold text-white tracking-tight">
                            INTEGRATED<br />
                            <span className="text-gray-500">OPTICS</span>
                        </h1>
                        <div className="h-0.5 w-12 bg-cv-primary"></div>
                    </div>
                    <div className="glass-panel rounded-lg p-5 flex flex-col gap-5 border border-white/5 bg-[#121214]/60">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                            <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">monitor_heart</span>
                                System Diagnostics
                            </span>
                            <span className="text-[10px] font-mono text-cv-primary animate-pulse">RUNNING</span>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                                <span>CPU_CORE_01</span>
                                <span>42%</span>
                            </div>
                            <div className="flex items-end gap-[2px] h-8 w-full opacity-80">
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-cv-primary waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-gray-500 waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-cv-primary waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-gray-500 waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-cv-primary waveform-bar"></div>
                                <div className="w-1 bg-gray-500 waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-gray-500 waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-cv-primary waveform-bar"></div>
                                <div className="w-1 bg-gray-600 waveform-bar"></div>
                                <div className="w-1 bg-gray-500 waveform-bar"></div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-2">
                                <div className="bg-white/5 rounded p-2 border border-white/5">
                                    <span className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Inference</span>
                                    <span className="block text-lg font-mono font-medium text-white">12<span className="text-xs text-gray-500">ms</span></span>
                                </div>
                                <div className="bg-white/5 rounded p-2 border border-white/5">
                                    <span className="block text-[10px] text-gray-500 uppercase font-mono mb-1">Throughput</span>
                                    <span className="block text-lg font-mono font-medium text-white">60<span className="text-xs text-gray-500">fps</span></span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-2 h-24 overflow-hidden relative border-t border-white/5 pt-2">
                            <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent z-10"></div>
                            <div className="flex flex-col gap-1 text-[9px] font-mono text-gray-500">
                                <span className="flex gap-2"><span className="text-cv-primary">&gt;&gt;</span> [SYS] Module init_complete</span>
                                <span className="flex gap-2"><span className="text-gray-600">&gt;&gt;</span> [NET] Handshake established (40ms)</span>
                                <span className="flex gap-2"><span className="text-gray-600">&gt;&gt;</span> [VIS] Lens calibration... OK</span>
                                <span className="flex gap-2"><span className="text-gray-600">&gt;&gt;</span> [BUF] Buffer stream allocated</span>
                                <span className="flex gap-2"><span className="text-gray-600">&gt;&gt;</span> [AI] Weights loaded: v.Pro.4</span>
                                <span className="flex gap-2"><span className="text-gray-600">&gt;&gt;</span> [SYS] Idle state. Ready.</span>
                            </div>
                        </div>
                    </div>
                    <button className="group relative overflow-hidden rounded bg-white text-black px-6 py-4 font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors w-full">
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Connect Source
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">input</span>
                        </span>
                    </button>
                </div>
                <div className="lg:col-span-9 w-full flex flex-col gap-6">
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-white/10 bg-black shadow-2xl group">
                        <div className="absolute inset-0 border-[1px] border-white/5 z-20 rounded-lg pointer-events-none"></div>

                        <div className="relative w-full h-full bg-gray-900">
                            <video
                                className="w-full h-full object-cover opacity-100 mix-blend-normal"
                                src="/resultado_tracking_opt.mp4"
                                title="Vision Console Feed"
                                controls
                                autoPlay
                                loop
                                muted
                                playsInline
                            ></video>
                        </div>

                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <button className="relative group overflow-hidden rounded bg-[#1c1c1f] border border-cv-primary/50 p-4 text-left transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:-translate-y-1">
                            <div className="absolute inset-0 bg-gradient-to-br from-cv-primary/5 to-transparent"></div>
                            <div className="relative z-10 flex flex-col items-start gap-3">
                                <div className="p-2 rounded bg-cv-primary/10 text-cv-primary">
                                    <span className="material-symbols-outlined text-xl">view_in_ar</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] text-cv-primary/60 font-mono uppercase tracking-widest mb-1">Mode A</span>
                                    <span className="block text-sm font-semibold text-white tracking-wide">Detección</span>
                                </div>
                            </div>
                            <div className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full bg-cv-primary shadow-[0_0_5px_#bfff00]"></div>
                        </button>
                        <button className="relative group overflow-hidden rounded bg-[#121214] border border-white/5 p-4 text-left transition-all hover:bg-[#1c1c1f] hover:border-white/20 hover:-translate-y-1">
                            <div className="relative z-10 flex flex-col items-start gap-3">
                                <div className="p-2 rounded bg-white/5 text-gray-400 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-xl">radar</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] text-gray-600 group-hover:text-gray-400 font-mono uppercase tracking-widest mb-1 transition-colors">Mode B</span>
                                    <span className="block text-sm font-semibold text-gray-400 group-hover:text-white tracking-wide transition-colors">Trackeo</span>
                                </div>
                            </div>
                        </button>
                        <button className="relative group overflow-hidden rounded bg-[#121214] border border-white/5 p-4 text-left transition-all hover:bg-[#1c1c1f] hover:border-white/20 hover:-translate-y-1">
                            <div className="relative z-10 flex flex-col items-start gap-3">
                                <div className="p-2 rounded bg-white/5 text-gray-400 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-xl">tag</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] text-gray-600 group-hover:text-gray-400 font-mono uppercase tracking-widest mb-1 transition-colors">Mode C</span>
                                    <span className="block text-sm font-semibold text-gray-400 group-hover:text-white tracking-wide transition-colors">Conteo</span>
                                </div>
                            </div>
                        </button>
                        <button className="relative group overflow-hidden rounded bg-[#121214] border border-white/5 p-4 text-left transition-all hover:bg-[#1c1c1f] hover:border-white/20 hover:-translate-y-1">
                            <div className="relative z-10 flex flex-col items-start gap-3">
                                <div className="p-2 rounded bg-white/5 text-gray-400 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-xl">insights</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] text-gray-600 group-hover:text-gray-400 font-mono uppercase tracking-widest mb-1 transition-colors">Mode D</span>
                                    <span className="block text-sm font-semibold text-gray-400 group-hover:text-white tracking-wide transition-colors">Análisis</span>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
