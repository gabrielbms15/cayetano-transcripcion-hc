"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranscription } from '@/context/TranscriptionContext';
import ASRSidebar from './ASRSidebar';
import ASRTopHeader from './ASRTopHeader';

export default function ProcessingPanel() {
    // Colors
    const gradientColors = ['#C95B5B', '#D99C52', '#E6D67E', '#6BBDB3', '#7B99C9', '#9A7BA3'];
    const barsPerColor = Math.floor(102 / gradientColors.length); // 17 barras por color

    const searchParams = useSearchParams();
    const id = searchParams.get('id');
    const { transcripts, updateTranscript } = useTranscription();
    const [activeTab, setActiveTab] = useState<'structure' | 'informe'>('structure');
    const [isTranscribing, setIsTranscribing] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // Audio State
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const activeTranscript = transcripts.find(t => t.id === id);

    // Form State
    const [formState, setFormState] = useState({
        titulo: 'Título',
        nombre: '',
        edad: '',
        hc: '',
        codigo_oa: '',
        fecha: new Date().toLocaleDateString('es-ES'),
        procedencia: '',
        indicacion: '',
        comprobante_pago: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleExportar = async () => {
        try {
            const data = {
                ...formState,
                hallazgos: activeTranscript?.analysis?.hallazgos || "",
                conclusion: activeTranscript?.analysis?.conclusion || ""
            };

            const response = await fetch('http://localhost:8001/transcribe/export/word', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error('Export failed');
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `informe_${new Date().getTime()}.docx`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error('Error exporting document:', error);
            alert("Hubo un error al exportar el documento.");
        }
    };

    const handleTranscribe = async () => {
        if (!activeTranscript?.file || !id) return;

        try {
            setIsTranscribing(true);
            updateTranscript(id, { status: 'Procesando' });

            const formData = new FormData();
            formData.append('file', activeTranscript.file);

            const response = await fetch('http://localhost:8001/transcribe/', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Transcription failed');
            }

            const data = await response.json();

            if (data.status === 'success' && data.text) {
                updateTranscript(id, {
                    status: 'Ready',
                    text: data.text
                });
            } else {
                updateTranscript(id, { status: 'Error' });
            }
        } catch (error) {
            console.error('Error transcribing:', error);
            updateTranscript(id, { status: 'Error' });
        } finally {
            setIsTranscribing(false);
        }
    };

    const handleAnalyze = async () => {
        if (!activeTranscript?.text || !id) return;

        try {
            setIsAnalyzing(true);

            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    status: 'success',
                    text: activeTranscript.text
                }),
            });

            if (!response.ok) {
                throw new Error('Analysis failed');
            }

            const data = await response.json();

            if (data) {
                updateTranscript(id, {
                    analysis: data
                });
            }
        } catch (error) {
            console.error('Error analyzing:', error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Waveform State
    const [waveform, setWaveform] = useState<number[]>([]);
    const [isLoadingWaveform, setIsLoadingWaveform] = useState(false);

    useEffect(() => {
        const fetchWaveform = async () => {
            if (!activeTranscript?.file) return;

            try {
                setIsLoadingWaveform(true);
                const formData = new FormData();
                formData.append('file', activeTranscript.file);

                const response = await fetch('http://localhost:8001/process/', {
                    method: 'POST',
                    body: formData,
                });

                if (response.ok) {
                    const data = await response.json();
                    if (data.waveform && Array.isArray(data.waveform)) {
                        setWaveform(data.waveform);
                    }
                }
            } catch (error) {
                console.error('Error fetching waveform:', error);
            } finally {
                setIsLoadingWaveform(false);
            }
        };

        if (activeTranscript?.file && waveform.length === 0) {
            fetchWaveform();
        }
    }, [activeTranscript]);

    // ... existing audio effects ...

    useEffect(() => {
        if (activeTranscript?.audioUrl) {
            audioRef.current = new Audio(activeTranscript.audioUrl);
            audioRef.current.addEventListener('loadedmetadata', () => {
                setDuration(audioRef.current?.duration || 0);
            });
            audioRef.current.addEventListener('timeupdate', () => {
                setCurrentTime(audioRef.current?.currentTime || 0);
            });
            audioRef.current.addEventListener('ended', () => {
                setIsPlaying(false);
            });

            return () => {
                if (audioRef.current) {
                    audioRef.current.pause();
                    audioRef.current = null;
                }
            };
        }
    }, [activeTranscript]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value);
        if (audioRef.current) {
            audioRef.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    const formatTime = (time: number) => {
        const m = Math.floor(time / 60);
        const s = Math.floor(time % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    if (!activeTranscript) {
        return (
            <div className="flex bg-asr-background-light dark:bg-asr-background-dark text-slate-900 dark:text-white h-screen overflow-hidden font-sans">
                <ASRSidebar />
                <main className="flex-1 flex items-center justify-center">
                    <p className="text-slate-500">Transcript not found. Please select a file from the Dashboard.</p>
                </main>
            </div>
        );
    }

    return (
        <div className="flex bg-asr-background-light dark:bg-asr-background-dark text-slate-900 dark:text-white h-screen overflow-hidden font-sans">
            <ASRSidebar />

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <ASRTopHeader title="Procesamiento" />
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 dark:border-asr-border-dark bg-accent-blue/20 dark:bg-asr-background-dark/50 backdrop-blur-md shrink-0">
                    <div className="flex items-center gap-4">
                        <button className="text-slate-500 hover:text-slate-900 dark:text-asr-text-secondary dark:hover:text-white transition-colors">
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                        <div>
                            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{activeTranscript.name}</h2>
                            <p className="text-xs text-slate-500 dark:text-asr-text-secondary flex items-center gap-2">
                                <span className="material-symbols-outlined text-[14px]">calendar_today</span> {activeTranscript.date}
                                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-zinc-700"></span>
                                <span className="material-symbols-outlined text-[14px]">timer</span> {activeTranscript.duration}
                                <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-zinc-700"></span>
                                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${activeTranscript.status === 'Ready' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' : 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-white'}`}>
                                    {activeTranscript.status}
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleTranscribe}
                            disabled={isTranscribing || activeTranscript.status !== 'Sin Procesar'}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-blue/60 text-black text-sm font-bold shadow-lg shadow-accent-blue/40 hover:bg-accent-blue hover:shadow-accent-blue/40 transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
                        >
                            {isTranscribing ? (
                                <>
                                    <span className="animate-spin material-symbols-outlined text-lg">progress_activity</span>
                                    Transcribiendo...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-lg">transcribe</span>
                                    Transcribir
                                </>
                            )}
                        </button>
                        <button
                            onClick={handleAnalyze}
                            disabled={isAnalyzing || activeTranscript.status !== 'Ready' || !!activeTranscript.analysis}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500 text-white text-sm font-bold shadow-lg shadow-purple-500/20 hover:bg-purple-600 transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
                        >
                            {isAnalyzing ? (
                                <>
                                    <span className="animate-spin material-symbols-outlined text-lg">progress_activity</span>
                                    Estructurando...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-lg">auto_awesome</span>
                                    Estructurar
                                </>
                            )}
                        </button>
                        <button
                            onClick={handleExportar}
                            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors"
                        >
                            <span className="material-symbols-outlined text-lg">download</span>
                            Exportar
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-lg">save</span>
                            Guardar
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-hidden flex flex-row">
                    {/* Left Column: Player & Transcript */}
                    <div className="flex-1 flex flex-col min-w-0 border-r border-slate-200 dark:border-asr-border-dark">
                        {/* Audio Player (Sticky Top) */}
                        <div className="p-4 bg-white dark:bg-asr-surface-dark border-b border-slate-200 dark:border-asr-border-dark z-10">
                            <div className="flex items-center gap-4 mb-2">
                                <button
                                    onClick={togglePlay}
                                    className="size-10 rounded-full bg-accent-blue text-black flex items-center justify-center hover:bg-blue-900 transition-colors shadow-lg shadow-blue-900/40"
                                >
                                    <span className="material-symbols-outlined text-2xl">{isPlaying ? 'pause' : 'play_arrow'}</span>
                                </button>
                                <div className="flex-1">
                                    <div className="h-12 flex items-center w-full justify-between opacity-90">
                                        {/* Waveform */}

                                        {isLoadingWaveform ? (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <span className="animate-spin material-symbols-outlined text-accent-blue">progress_activity</span>
                                            </div>
                                        ) : waveform.length > 0 ? (
                                            <div className="h-12 flex items-center w-full justify-between rounded-lg">
                                                {waveform.map((value, i) => {
                                                    const colorIndex = Math.floor(i / barsPerColor);
                                                    const color = gradientColors[colorIndex] || gradientColors[gradientColors.length - 1];
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="w-1 rounded-full transition-all duration-200 shrink-0"
                                                            style={{ height: `${Math.max(10, Math.abs(value) * 100)}%`, backgroundColor: color }}
                                                        ></div>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            // Fallback to fake waveform if no data
                                            [...Array(100)].map((_, i) => (
                                                <div key={i} className="w-1 bg-accent-blue/80 rounded-full shrink-0" style={{ height: `${Math.max(20, Math.abs(Math.sin(i * 0.2)) * 100)}%` }}></div>
                                            ))
                                        )}
                                    </div>
                                    <input
                                        type="range"
                                        min={0}
                                        max={duration}
                                        value={currentTime}
                                        onChange={handleSeek}
                                        className="w-full h-1 bg-slate-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-accent-blue/80 [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:scale-125 transition-all"
                                    />
                                </div>
                                <span className="text-sm font-mono text-slate-500 dark:text-asr-text-secondary">
                                    {formatTime(currentTime)} / {activeTranscript.duration}
                                </span>
                            </div>
                        </div>

                        {/* Transcript Scroll Area */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50 dark:bg-black/20">
                            {activeTranscript.text ? (
                                <div className="rounded-xl border border-slate-200 dark:border-asr-border-dark bg-white dark:bg-asr-surface-dark shadow-sm overflow-hidden">
                                    {/* Header de la tarjeta */}
                                    <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-100 dark:border-asr-border-dark bg-slate-50 dark:bg-black/20">
                                        <span className="material-symbols-outlined text-accent-blue text-xl">record_voice_over</span>
                                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-asr-text-secondary">Transcripción</span>
                                    </div>
                                    {/* Cuerpo del texto */}
                                    <p
                                        className="text-slate-700 dark:text-zinc-300 leading-relaxed text-sm whitespace-pre-wrap p-5 cursor-text outline-none focus:ring-2 focus:ring-accent-blue/30 rounded-b-xl transition-all"
                                        contentEditable
                                        suppressContentEditableWarning
                                    >
                                        {activeTranscript.text}
                                    </p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400 pt-20">
                                    <span className="material-symbols-outlined text-5xl mb-5">graphic_eq</span>
                                    <p className="text-xl">Haz clic en "Transcribir" para iniciar el procesamiento.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Analysis & Tools */}
                    <aside className="w-[400px] bg-white dark:bg-asr-surface-dark flex flex-col shrink-0">
                        {/* Tabs */}
                        <div className="flex border-b border-slate-200 dark:border-asr-border-dark px-2">
                            <button
                                onClick={() => setActiveTab('structure')}
                                className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'structure' ? 'border-accent-blue text-slate-900 dark:text-white' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-asr-text-secondary dark:hover:text-white'}`}
                            >
                                Estructura Automática
                            </button>
                            <button
                                onClick={() => setActiveTab('informe')}
                                className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'informe' ? 'border-accent-blue text-slate-900 dark:text-white' : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-asr-text-secondary dark:hover:text-white'}`}
                            >
                                Informe
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {activeTab === 'structure' ? (
                                <div className="space-y-6">
                                    {/* HALLAZGOS */}
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-orange-500">
                                            <span className="material-symbols-outlined">biotech</span>
                                            <h3 className="text-xs font-bold uppercase tracking-wider">Hallazgos</h3>
                                        </div>
                                        <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed bg-orange-500/10 dark:bg-black/20 p-3 rounded-lg border border-orange-500 dark:border-white/5 min-h-[60px] whitespace-pre-wrap">
                                            {activeTranscript.analysis?.hallazgos || ""}
                                        </p>
                                    </div>

                                    {/* CONCLUSIÓN */}
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-green-400">
                                            <span className="material-symbols-outlined">check_circle</span>
                                            <h3 className="text-xs font-bold uppercase tracking-wider">Conclusión</h3>
                                        </div>
                                        <div className="p-3 rounded-lg border border-green-500 dark:border-green-500 bg-green-500/15 dark:bg-green-900/10 min-h-[40px]">
                                            <p className="text-sm text-slate-700 dark:text-zinc-300">{activeTranscript.analysis?.conclusion || ""}</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Datos del Informe</h3>

                                    <div className="space-y-3">
                                        {[
                                            { name: 'titulo', label: 'Título' },
                                            { name: 'nombre', label: 'Nombre' },
                                            { name: 'edad', label: 'Edad' },
                                            { name: 'hc', label: 'H.C.' },
                                            { name: 'codigo_oa', label: 'Código OA' },
                                            { name: 'fecha', label: 'Fecha' },
                                            { name: 'procedencia', label: 'Procedencia' },
                                            { name: 'indicacion', label: 'Indicación' },
                                            { name: 'comprobante_pago', label: 'Comprobante de pago' },
                                        ].map((field) => (
                                            <div key={field.name} className="flex flex-col gap-1">
                                                <label className="text-xs font-medium text-slate-600 dark:text-zinc-400">{field.label}</label>
                                                <input
                                                    type="text"
                                                    name={field.name}
                                                    value={formState[field.name as keyof typeof formState]}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-asr-border-dark rounded-md px-3 py-2 text-sm text-slate-700 dark:text-white focus:border-accent-blue/80 outline-none"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </main>
        </div >
    );
}
