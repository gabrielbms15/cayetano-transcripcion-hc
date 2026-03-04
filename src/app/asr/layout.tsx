"use client";

import React from 'react';
import { TranscriptionProvider } from '@/context/TranscriptionContext';

export default function ASRLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <TranscriptionProvider>
            {children}
        </TranscriptionProvider>
    );
}
