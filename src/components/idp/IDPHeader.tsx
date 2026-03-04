import React from 'react';
import { SchemaType } from '@/types/idp';

interface IDPHeaderProps {
    fileNames: string[];
    activeIndex: number;
    docType: SchemaType;
    onTabClick: (index: number) => void;
    onTabClose: (index: number) => void;
    onExport: () => void;
    onVerifyAll: () => void;
}

export default function IDPHeader({ fileNames, activeIndex, docType, onTabClick, onTabClose, onExport, onVerifyAll }: IDPHeaderProps) {
    const getDocLabel = (type: SchemaType) => {
        switch (type) {
            case 'invoice': return 'Facturas';
            case 'identity': return 'Documentos de Identidad';
            case 'insurance': return 'Pólizas de Seguro';
            default: return 'Documento';
        }
    };

    return (
        <header className="h-14 flex items-center justify-between px-8 border-b border-slate-200 dark:border-slate-800 bg-total-dark/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-6 overflow-hidden">
                <div className="flex items-center gap-2 text-sm shrink-0">
                    <span className="text-slate-400 font-bold">{getDocLabel(docType)}</span>
                    <span className="material-symbols-outlined text-sm text-slate-600">chevron_right</span>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mask-gradient-right">
                    {fileNames.length > 0 ? fileNames.map((name, index) => (
                        <div
                            key={index}
                            onClick={() => onTabClick(index)}
                            className={`
                                group flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-all select-none
                                ${index === activeIndex
                                    ? 'bg-secondary text-black border-secondary shadow-lg shadow-primary/10'
                                    : 'bg-transparent text-slate-400 border-slate-700 hover:border-slate-500 hover:text-slate-200'}
                            `}
                        >
                            <span className="truncate max-w-[150px]">{name}</span>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onTabClose(index);
                                }}
                                className={`
                                    size-4 rounded-full flex items-center justify-center transition-colors
                                    ${index === activeIndex
                                        ? 'hover:bg-black/10 text-black/50 hover:text-black'
                                        : 'hover:bg-slate-700 text-slate-500 hover:text-slate-300'}
                                `}
                            >
                                <span className="material-symbols-outlined text-[10px] font-bold">close</span>
                            </button>
                        </div>
                    )) : (
                        <div className="p-1 text-slate-500 text-sm font-bold">
                            No hay archivos seleccionados
                        </div>
                    )}
                </div>
            </div>
            <div className="flex items-center gap-2">
                <button
                    onClick={onExport}
                    className="px-3 py-1.5 bg-accent-blue dark:bg-slate-800 rounded-lg text-[11px] font-bold flex items-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                    <span className="material-symbols-outlined text-sm">download</span>
                    Exportar
                </button>
                <button
                    onClick={onVerifyAll}
                    className="px-4 py-1.5 bg-secondary text-black rounded-lg text-[11px] font-bold flex items-center gap-2 shadow-sm hover:brightness-110 transition-all"
                >
                    <span className="material-symbols-outlined text-sm">verified</span>
                    Verificar Todo
                </button>
            </div>
        </header>
    );
}
