import React from 'react';

interface ResultsHeaderProps {
    viewMode: 'form' | 'json';
    onToggleView: (mode: 'form' | 'json') => void;
}

export default function ResultsHeader({ viewMode, onToggleView }: ResultsHeaderProps) {
    return (
        <div className="flex items-center justify-between py-1.5 px-8 border-b border-slate-200 dark:border-slate-800 bg-slate-400 dark:bg-[#202228]">
            <h2 className="text-sm font-bold">Datos extraidos</h2>
            <div className="flex p-1 bg-total-dark dark:bg-slate-800 rounded-xl w-fit">
                <button
                    onClick={() => onToggleView('form')}
                    className={`px-4 py-0.5 rounded-lg text-sm font-bold transition-all ${viewMode === 'form' ? 'bg-accent-blue dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                >
                    Formulario
                </button>
                <button
                    onClick={() => onToggleView('json')}
                    className={`px-4 py-0.5 rounded-lg text-sm font-bold transition-all ${viewMode === 'json' ? 'bg-accent-blue dark:bg-slate-700 shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                >
                    JSON
                </button>
            </div>
        </div>
    );
}
