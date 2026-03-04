"use client";

import React, { useRef } from 'react';
import { useTranscription, Transcript } from '@/context/TranscriptionContext';

interface ASRTopHeaderProps {
    title: string;
}

export default function ASRTopHeader({ title }: ASRTopHeaderProps) {
    const { addTranscript } = useTranscription();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const formatDuration = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = Math.floor(seconds % 60);

        if (h > 0) {
            return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        }
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const objectUrl = URL.createObjectURL(file);
        const audio = new Audio(objectUrl);

        audio.onloadedmetadata = () => {
            const duration = formatDuration(audio.duration);

            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

            const id = crypto.randomUUID();
            const newTranscript: Transcript = {
                id: id,
                name: file.name,
                status: 'Sin Procesar',
                duration: duration,
                date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                time: timeString,
                source: '',
                audioUrl: objectUrl,
                file: file
            };

            addTranscript(newTranscript);
        };
    };

    return (
        <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 dark:border-asr-border-dark bg-slate-500 dark:bg-asr-background-dark/50 backdrop-blur-md sticky top-0 z-10 transition-colors duration-300">
            <h2 className="text-3xl font-bold tracking-tight text-total-dark dark:text-white" style={{ fontFamily: "'Aharoni', sans-serif" }}>{title}</h2>
            <div className="flex items-center gap-4">
                {/* Action Buttons */}
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".mp3,.wav,.mp4"
                    onChange={handleFileChange}
                />
                <button
                    onClick={handleUploadClick}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-asr-surface-dark border border-asr-border-dark text-white text-sm font-medium hover:bg-white/5 hover:border-white/20 transition-all"
                >
                    <span className="material-symbols-outlined text-lg">upload_file</span>
                    Subir audio
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-asr-primary/60 text-black text-sm font-bold  hover:bg-white/5 hover:border-white/20 transition-all">
                    <span className="material-symbols-outlined text-lg">mic</span>
                    Nueva grabación
                </button>
                <div className="h-8 w-px bg-slate-200 dark:bg-asr-border-dark mx-2"></div>
                <button className="relative p-2 text-total-dark dark:text-asr-text-secondary hover:text-slate-900 dark:hover:text-white transition-colors">
                    <span className="material-symbols-outlined">notifications</span>
                    <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-asr-background-dark"></span>
                </button>
            </div>
        </header>
    );
}
