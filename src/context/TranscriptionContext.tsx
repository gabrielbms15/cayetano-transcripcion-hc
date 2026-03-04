"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';


export interface Analysis {
    hallazgos: string;
    conclusion: string;
}

export interface Transcript {
    id: string;
    name: string;
    status: 'Ready' | 'Procesando' | 'Error' | 'Sin Procesar';
    duration: string;
    date: string;
    time?: string;
    source: string;
    audioUrl?: string;
    file?: File;
    text?: string;
    analysis?: Analysis;
}

interface TranscriptionContextType {
    transcripts: Transcript[];
    addTranscript: (transcript: Transcript) => void;
    updateTranscript: (id: string, updates: Partial<Transcript>) => void;
}

const TranscriptionContext = createContext<TranscriptionContextType | undefined>(undefined);

export function TranscriptionProvider({ children }: { children: ReactNode }) {
    const [transcripts, setTranscripts] = useState<Transcript[]>([]);

    const addTranscript = (transcript: Transcript) => {
        setTranscripts((prev) => [transcript, ...prev]);
    };

    const updateTranscript = (id: string, updates: Partial<Transcript>) => {
        setTranscripts((prev) => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    };

    return (
        <TranscriptionContext.Provider value={{ transcripts, addTranscript, updateTranscript }}>
            {children}
        </TranscriptionContext.Provider>
    );
}

export function useTranscription() {
    const context = useContext(TranscriptionContext);
    if (context === undefined) {
        throw new Error('useTranscription must be used within a TranscriptionProvider');
    }
    return context;
}
