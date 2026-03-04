import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ASRSidebar() {
    return (
        <aside className="w-64 bg-total-dark dark:bg-asr-surface-dark border-r border-slate-200 dark:border-asr-border-dark flex flex-col shrink-0 transition-colors duration-300">
            {/* Logo Area */}
            <div className="flex items-center justify-center p-9">
                <Image
                    src="/cayetano1.png"
                    alt="Logo"
                    width={480}
                    height={480}
                    className="object-contain"
                    priority
                />
            </div>
            {/* Main Navigation */}
            <nav className="flex-1 px-4 flex flex-col gap-1 overflow-y-auto">
                <Link href="/asr" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 transition-colors font-medium">
                    <span className="material-symbols-outlined">dashboard</span>
                    Panel de Control
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 transition-colors font-medium">
                    <span className="material-symbols-outlined">folder_open</span>
                    Mis archivos
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 transition-colors font-medium">
                    <span className="material-symbols-outlined">bar_chart</span>
                    Analíticas
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 transition-colors font-medium">
                    <span className="material-symbols-outlined">settings</span>
                    Configuración
                </Link>
                <div className="my-4 border-t border-slate-200 dark:border-asr-border-dark"></div>
                <p className="px-3 text-xs font-semibold text-slate-400 dark:text-gray-500 uppercase tracking-wider mb-2">Team</p>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 transition-colors font-medium">
                    <span className="material-symbols-outlined">group</span>
                    Members
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-500 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 transition-colors font-medium">
                    <span className="material-symbols-outlined">credit_card</span>
                    Billing
                </Link>
            </nav>
            {/* Quota Usage */}
            <div className="p-4 mx-4 mb-4 bg-slate-50/60 dark:bg-black/20 rounded-xl border border-slate-200 dark:border-asr-border-dark">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-medium text-total-dark dark:text-asr-text-secondary">Storage Used</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-white">75%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-white/10 rounded-full h-1.5">
                    <div className="bg-accent-blue h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <p className="text-[10px] text-total-dark dark:text-gray-500 mt-2">15 hours remaining this month</p>
            </div>
            {/* User Profile */}
            <div className="p-4 border-t border-slate-200 dark:border-asr-border-dark">
                <div className="flex items-center gap-3">
                    <div className="size-9 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCVuZiKkQmeujoLfHVMOW7VwBChqCPO0ax3oahV2Q1LP_zkHMUraBmLIeKdpSkEiQTC8di0qwFWp8C6XsbyenEUUvOnQglb5B0cjL1-1cGFCvHdcB6IOWBWAZAou0b5QA3tHLEssIz0Q4CwVTo_EfdnynQpMo-eNuEHhYx1IFUxm9uDItkA8rPbtWcV458GxA-7dh-vsi3SlVO5lqvMOAp2D3TGs_bKic0HWIb2O6DbHpex8xjP75kpHPy0-MLEplCUzaEZqbIFQ4I9")' }}>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate text-white dark:text-white">Gabriek Sanchez</p>
                        <p className="text-xs truncate text-asr-text-secondary">gabriel.marcos@upch.pe</p>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-xl">logout</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}
