import React from 'react';
import Image from 'next/image';
import { SchemaType } from '@/types/idp';

interface IDPSidebarProps {
    selectedType: SchemaType;
    onSelect: (type: SchemaType) => void;
}

export default function IDPSidebar({ selectedType, onSelect }: IDPSidebarProps) {
    const isSelected = (type: SchemaType) => selectedType === type;

    return (
        <aside className="w-[380px] bg-total-dark flex flex-col justify-between border-r border-slate-800 shrink-0">
            <div className="flex flex-col gap-8 p-6">
                <div className="flex items-center gap-3 p-5">
                    <div className="flex items-center justify-center">
                        <Image
                            src="/hannah (1).webp"
                            alt="Hannah Lab Logo"
                            width={50}
                            height={50}
                            className="w-15 h-15 object-contain"
                        />
                    </div>
                    <h2 className="font-righteous text-2xl font-bold tracking-wider text-white leading-none">
                        <span className="text-secondary/90">Hannah</span>
                        <br />
                        <span className="text-white/90">Lab</span>
                    </h2>
                </div>
                <div className="space-y-6">
                    <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-3">Tipos de Documentos</p>
                        <nav className="flex flex-col gap-1">
                            {/* Invoices */}
                            <div
                                onClick={() => onSelect('invoice')}
                                className={`flex items-center gap-3 px-3 py-3 cursor-pointer transition-colors group ${isSelected('invoice') ? 'rounded-lg bg-primary/10 text-primary border border-primary/20' : 'text-slate-400 hover:text-white'}`}
                            >
                                <span className="material-symbols-outlined" style={isSelected('invoice') ? { fontVariationSettings: "'FILL' 1" } : {}}>receipt_long</span>
                                <p className={`text-sm ${isSelected('invoice') ? 'font-bold' : 'font-medium'}`}>Facturas</p>
                                {isSelected('invoice') && <span className="ml-auto size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(89,255,0,0.6)]"></span>}
                            </div>

                            {/* Identity Documents */}
                            <div
                                onClick={() => onSelect('identity')}
                                className={`flex items-center gap-3 px-3 py-3 cursor-pointer transition-colors group ${isSelected('identity') ? 'rounded-lg bg-primary/10 text-primary border border-primary/20' : 'text-slate-400 hover:text-white'}`}
                            >
                                <span className="material-symbols-outlined" style={isSelected('identity') ? { fontVariationSettings: "'FILL' 1" } : {}}>badge</span>
                                <p className={`text-sm ${isSelected('identity') ? 'font-bold' : 'font-medium'}`}>Documentos de Identidad</p>
                                {isSelected('identity') && <span className="ml-auto size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(89,255,0,0.6)]"></span>}
                            </div>

                            {/* Insurance Policies */}
                            <div
                                onClick={() => onSelect('insurance')}
                                className={`flex items-center gap-3 px-3 py-3 cursor-pointer transition-colors group ${isSelected('insurance') ? 'rounded-lg bg-primary/10 text-primary border border-primary/20' : 'text-slate-400 hover:text-white'}`}
                            >
                                <span className="material-symbols-outlined" style={isSelected('insurance') ? { fontVariationSettings: "'FILL' 1" } : {}}>shield_with_heart</span>
                                <p className={`text-sm ${isSelected('insurance') ? 'font-bold' : 'font-medium'}`}>Polizas de Seguro</p>
                                {isSelected('insurance') && <span className="ml-auto size-2 rounded-full bg-primary shadow-[0_0_8px_rgba(89,255,0,0.6)]"></span>}
                            </div>

                            <div className="flex items-center gap-3 px-3 py-3 text-slate-400 hover:text-white cursor-pointer transition-colors group">
                                <span className="material-symbols-outlined group-hover:text-primary transition-colors">history_edu</span>
                                <p className="text-sm font-medium">Contratos</p>
                            </div>
                        </nav>
                    </div>
                    <div className="pt-4 border-t border-slate-800">
                        <nav className="flex flex-col gap-1">
                            <div className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white cursor-pointer transition-colors">
                                <span className="material-symbols-outlined text-sm">settings</span>
                                <p className="text-xs font-medium">Configuraciones</p>
                            </div>
                            <div className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white cursor-pointer transition-colors">
                                <span className="material-symbols-outlined text-sm">terminal</span>
                                <p className="text-xs font-medium">Documentacion de la API</p>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>
            <div className="p-6">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/30">
                    <div className="size-8 rounded-full bg-slate-600 overflow-hidden relative">
                        <Image alt="User avatar"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxu7GDigwVh-wXB98wtuSm3tWfHzuLr1xDlqfGRlYFNLPHRsDZzUQ9Wj59MKOe4URLBjyd2rlS8HYLhJAr_Z3zOR_wYjnebJ-WMesie9hoL4HiAWnJsfP4zODL_5OhqdDYQb9-7bWl6fPqpA_SVdT0jnJXmULes7Q74zBXRakZLL9F8wwCNHTwbHXwWKvvpDMilEZWhglra3EN2J4UxRYVY8OnfICvtTSu5Ks_f25tGn6FQ07wlJMvBr9wHRGEqVzoX-uNBtQ1EITP"
                            fill className="object-cover" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-white text-xs font-bold">Alex Chen</p>
                        <p className="text-slate-400 text-[10px]">Developer Tier</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
