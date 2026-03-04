import React from 'react';

interface IDPUploadAreaProps {
    onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function IDPUploadArea({ onFileSelect }: IDPUploadAreaProps) {
    return (
        <div className="bg-slate-400 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-3 shrink-0 z-20">
            <div className="max-w-3xl mx-auto">
                <label className="border-2 border-primary/30 hover:border-primary bg-total-dark/80 rounded-xl px-10 py-2 transition-all cursor-pointer flex items-center justify-between group">
                    <input type="file" className="hidden" accept=".pdf,.jpg,.png" multiple onChange={onFileSelect} />
                    <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 size-9 rounded-full bg-secondary flex items-center justify-center text-black shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined font-bold">cloud_upload</span>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white dark:text-white">Subir Nuevo Archivo</h3>
                            <p className="text-xs text-white dark:text-white">Sube o arrastra un archivo PDF, JPG, o PNG</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
                        <div className="px-6 py-2 bg-secondary text-black rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/30 hover:brightness-110 transition-all">
                            Buscar Archivo
                        </div>
                    </div>
                </label>
            </div>
        </div>
    );
}
