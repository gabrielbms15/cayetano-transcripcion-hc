import React from "react";

export default function PrismaticModules() {
    const modules = [
        {
            title: "Transcripción y analisis de audio",
            img: "/audiototext.webp",
            icon: "graphic_eq",
            desc: "Transcripción y resumen de audios, llamadas y reuniones en tiempo real.",
            tags: ["Real-time", "Multi-speaker"],
            link: "/asr"
        },
        {
            title: "Procesador Inteligente de Documentos",
            img: "/idp.webp",
            icon: "article",
            desc: "Extrae data estructurada de documentos no estructurados.",
            tags: ["99.8% Accuracy", "OCR+NLP"],
            link: "/idp"
        },
        {
            title: "Vison Computacional para la industria",
            img: "/computervision.webp",
            icon: "visibility",
            desc: "Visión computacional para control de calidad y vigilancia.",
            tags: ["Obj_Detect", "Facial_Rec"],
            link: "/cv"
        },
        {
            title: "Agentes de IA",
            img: "/agentes.webp",
            icon: "chat_bubble",
            desc: "Asistentes personales que ejecutan tus flujos de trabajos repetitivos por ti",
            tags: ["RAG_Support", "Secure"],
        },
        {
            title: "Sistemas de gestión",
            img: "/erp.webp",
            icon: "hub",
            desc: "Sistemas de gestión para áreas de contabilidad, finanzas y recursos humanos.",
            tags: ["Analytics", "Governance"],
            link: "https://hannah-contable.up.railway.app/"
        },
        {
            title: "Automatización de procesos",
            img: "/automation2.webp",
            icon: "settings_suggest",
            desc: "Robot process automation, python scripting, e IA para manejar tareas repetitivas en backoffice.",
            tags: ["Headless", "Low-Code"],
        },
    ];

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-transparent via-primary/30 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white">
                        Nuestras soluciones
                    </h2>
                    <p className="font-mono text-xs text-secondary/80 uppercase tracking-widest">
                        Nos enfocamos en satisfacer todas tus necesidades, mediante el acompañamiento y creación de soluciones personalizadas para cada cliente.
                    </p>
                </div>
            </div>

            {/* Grid Layout Replacement */}
            <div className="w-full px-6 md:px-12 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {modules.map((mod, i) => (
                        <div key={i} className="cyber-card-wrapper h-full group">
                            <div className="cyber-card-border h-full">
                                {mod.link ? (
                                    <a href={mod.link} className="cyber-card-content h-full flex flex-col p-1 block">
                                        <div className="bg-black/40 rounded-xl overflow-hidden h-64 relative mb-4 border-b border-white/5 m-1">
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                                            <img
                                                alt={mod.title}
                                                className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700"
                                                src={mod.img}
                                            />
                                            <div className="absolute top-4 right-4 bg-white/5 backdrop-blur-md p-2 rounded-lg border border-white/10 z-20 group-hover:border-primary/50 transition-colors">
                                                <span className="material-symbols-outlined text-primary font-light">
                                                    {mod.icon}
                                                </span>
                                            </div>
                                            <div className="absolute bottom-4 left-4 z-20">
                                                <h3 className="text-xl font-bold text-white mb-1 font-mono">
                                                    {mod.title}
                                                </h3>
                                                <div className="h-0.5 w-12 bg-primary group-hover:w-full transition-all duration-500"></div>
                                            </div>
                                        </div>

                                        <div className="px-5 pb-6 flex-grow">
                                            <p className="text-sm text-gray-400 mb-6 font-light leading-relaxed">
                                                {mod.desc}
                                            </p>
                                            <div className="flex flex-wrap gap-2 text-[10px] font-mono text-primary/80 uppercase">
                                                {mod.tags.map((tag, j) => (
                                                    <span
                                                        key={j}
                                                        className="px-2 py-1 bg-primary/10 rounded border border-primary/20"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </a>
                                ) : (
                                    <div className="cyber-card-content h-full flex flex-col p-1">
                                        <div className="bg-black/40 rounded-xl overflow-hidden h-64 relative mb-4 border-b border-white/5 m-1">
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                                            <img
                                                alt={mod.title}
                                                className="w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700"
                                                src={mod.img}
                                            />
                                            <div className="absolute top-4 right-4 bg-white/5 backdrop-blur-md p-2 rounded-lg border border-white/10 z-20 group-hover:border-primary/50 transition-colors">
                                                <span className="material-symbols-outlined text-primary font-light">
                                                    {mod.icon}
                                                </span>
                                            </div>
                                            <div className="absolute bottom-4 left-4 z-20">
                                                <h3 className="text-xl font-bold text-white mb-1 font-mono">
                                                    {mod.title}
                                                </h3>
                                                <div className="h-0.5 w-12 bg-primary group-hover:w-full transition-all duration-500"></div>
                                            </div>
                                        </div>

                                        <div className="px-5 pb-6 flex-grow">
                                            <p className="text-sm text-gray-400 mb-6 font-light leading-relaxed">
                                                {mod.desc}
                                            </p>
                                            <div className="flex flex-wrap gap-2 text-[10px] font-mono text-primary/80 uppercase">
                                                {mod.tags.map((tag, j) => (
                                                    <span
                                                        key={j}
                                                        className="px-2 py-1 bg-primary/10 rounded border border-primary/20"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center px-6">
                <button className="bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-primary/50 text-sm font-mono tracking-wider px-10 py-4 rounded-sm transition-all duration-300 w-full md:w-auto uppercase">
                    [ Load_More_Modules ]
                </button>
            </div>
        </section>
    );
}
