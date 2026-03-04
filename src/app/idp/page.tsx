"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import IDPSidebar from "@/components/idp/IDPSidebar";
import IDPHeader from "@/components/idp/IDPHeader";
import IDPUploadArea from "@/components/idp/IDPUploadArea";
import ExtractionResults from "@/components/idp/ExtractionResults";
import IDPDocumentPreview from "@/components/idp/IDPDocumentPreview";
import { ExtractedData, SchemaType } from "@/types/idp";

export default function DocumentPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [selectedFileIndex, setSelectedFileIndex] = useState<number>(0);
    const [workerReady, setWorkerReady] = useState(false);
    const [results, setResults] = useState<Record<string, ExtractedData>>({});
    const [isProcessing, setIsProcessing] = useState(false);
    const [viewMode, setViewMode] = useState<"form" | "json">("form");
    const [selectedDocType, setSelectedDocType] = useState<SchemaType>('invoice');

    useEffect(() => {
        const configurePdfWorker = async () => {
            try {
                const { pdfjs } = await import("react-pdf");

                pdfjs.GlobalWorkerOptions.workerSrc =
                    `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

                setWorkerReady(true);
            } catch (error) {
                console.error("Error configuring PDF worker:", error);
            }
        };

        configurePdfWorker();
    }, []);

    const processFiles = async (fileList: File[]) => {
        setIsProcessing(true);
        const newResults = { ...results };

        // Determine endpoint based on selected type
        let endpoint = 'invoice';
        if (selectedDocType === 'identity') endpoint = 'identity';
        if (selectedDocType === 'insurance') endpoint = 'insurance';

        for (const file of fileList) {
            // Skip if already processed (optional, but good for "add more files" flows)
            // For now, we re-process if re-uploaded or just process new ones
            // Actually, let's just process them all as requested "envian una por una"

            try {
                const formData = new FormData();
                formData.append('file', file);

                const response = await fetch(`http://localhost:8001/extract/${endpoint}`, {
                    method: 'POST',
                    body: formData,
                });

                if (response.ok) {
                    const data = await response.json();
                    newResults[file.name] = data;
                    setResults(prev => ({ ...prev, [file.name]: data }));
                } else {
                    console.error(`Error extracting ${endpoint} data for ${file.name}:`, response.statusText);
                }
            } catch (error) {
                console.error(`Error calling extraction API for ${file.name}:`, error);
            }
        }
        setIsProcessing(false);
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const newFiles = Array.from(e.target.files);
            setFiles(newFiles);
            setResults({}); // Clear previous results
            setSelectedFileIndex(0); // Reset to first file

            await processFiles(newFiles);
        }
    };

    const handleDocTypeSelect = (type: SchemaType) => {
        setSelectedDocType(type);
        setFiles([]);
        setResults({});
        setViewMode('form');
        setSelectedFileIndex(0);
    };

    const handleTabClick = (index: number) => {
        setSelectedFileIndex(index);
        setViewMode('form');
    };

    const handleTabClose = (index: number) => {
        const fileToRemove = files[index];
        const newFiles = files.filter((_, i) => i !== index);
        setFiles(newFiles);

        // Clean up results
        const newResults = { ...results };
        delete newResults[fileToRemove.name];
        setResults(newResults);

        // Adjust selected index
        if (newFiles.length === 0) {
            setSelectedFileIndex(0);
        } else if (index === selectedFileIndex) {
            // If closing active tab, select the one before it, or the first one
            setSelectedFileIndex(Math.max(0, index - 1));
        } else if (index < selectedFileIndex) {
            // If closing a tab before the active one, decrement index
            setSelectedFileIndex(selectedFileIndex - 1);
        }
    };

    const handleExport = async () => {
        if (selectedDocType !== 'invoice') {
            console.warn('Export is only available for invoices at this time.');
            return;
        }

        const dataToExport = files
            .map(f => results[f.name])
            .filter(Boolean);

        if (dataToExport.length === 0) {
            console.warn('No data to export');
            return;
        }

        try {
            const response = await fetch('http://localhost:8001/export/invoice', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToExport),
            });

            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `invoices_export_${new Date().toISOString().split('T')[0]}.xlsx`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                a.remove();
            } else {
                console.error('Export failed:', response.statusText);
            }
        } catch (error) {
            console.error('Error exporting data:', error);
        }
    };

    const currentFile = files[selectedFileIndex] || null;
    const currentData = currentFile ? results[currentFile.name] : null;

    return (
        <div className="flex h-screen overflow-hidden bg-asr-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
            <IDPSidebar selectedType={selectedDocType} onSelect={handleDocTypeSelect} />

            <main className="flex-1 flex flex-col min-w-0 bg-asr-background-light dark:bg-background-dark">
                <IDPHeader
                    fileNames={files.map(f => f.name)}
                    activeIndex={selectedFileIndex}
                    docType={selectedDocType}
                    onTabClick={handleTabClick}
                    onTabClose={handleTabClose}
                    onExport={handleExport}
                    onVerifyAll={() => console.log('Verify All clicked')}
                />

                <div className="flex-1 overflow-hidden flex">
                    <ExtractionResults
                        data={currentData}
                        type={selectedDocType}
                        viewMode={viewMode}
                        onToggleView={setViewMode}
                        isProcessing={isProcessing && !currentData}
                    />

                    <IDPDocumentPreview
                        file={currentFile}
                        docType={selectedDocType}
                        workerReady={workerReady}
                    />
                </div>

                <IDPUploadArea onFileSelect={handleFileChange} />
            </main>
        </div>
    );
}
