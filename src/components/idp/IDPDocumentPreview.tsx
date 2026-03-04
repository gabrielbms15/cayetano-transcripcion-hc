import React, { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { SchemaType } from '@/types/idp';
import Image from 'next/image';

const Document = dynamic(() => import("react-pdf").then(mod => mod.Document), { ssr: false });
const Page = dynamic(() => import("react-pdf").then(mod => mod.Page), { ssr: false });

interface IDPDocumentPreviewProps {
    file: File | null;
    docType: SchemaType;
    workerReady: boolean;
}

export default function IDPDocumentPreview({ file, docType, workerReady }: IDPDocumentPreviewProps) {
    const imageUrl = useMemo(() => {
        if (file && file.type.startsWith('image/')) {
            return URL.createObjectURL(file);
        }
        return null;
    }, [file, docType]);

    // Clean up object URL when component unmounts or file changes
    React.useEffect(() => {
        return () => {
            if (imageUrl) {
                URL.revokeObjectURL(imageUrl);
            }
        };
    }, [imageUrl]);

    return (
        <section className="w-[680px] p-8 border-l border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#1a1c21] relative flex flex-col gap-4">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-total-dark uppercase tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    Document View
                </span>
            </div>
            <div className="flex-1 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 relative overflow-hidden flex items-center justify-center">
                {file ? (
                    file.type.startsWith('image/') ? (
                        // Image Preview
                        <div className="relative w-full h-full p-4 flex items-center justify-center">
                            {imageUrl && (
                                <img
                                    src={imageUrl}
                                    alt="Document Preview"
                                    className="max-w-full max-h-full object-contain shadow-lg rounded-lg"
                                />
                            )}
                        </div>
                    ) : (
                        // PDF Preview
                        workerReady ? (
                            <div className="w-full h-full overflow-auto flex justify-center items-start pt-4">
                                <Document
                                    file={file}
                                    className="max-w-full"
                                    loading={<div className="text-white text-xs">Loading PDF...</div>}
                                    error={<div className="text-red-500 text-xs text-center p-4">Failed to load PDF file.</div>}
                                >
                                    <Page
                                        pageNumber={1}
                                        width={540}
                                        renderTextLayer={false}
                                        renderAnnotationLayer={false}
                                        className="shadow-lg"
                                    />
                                </Document>
                            </div>
                        ) : (
                            <div className="text-white text-xs">Initializing PDF viewer...</div>
                        )
                    )
                ) : (
                    <div className="text-slate-400 text-xs text-center">No document loaded</div>
                )}
            </div>
        </section>
    );
}
