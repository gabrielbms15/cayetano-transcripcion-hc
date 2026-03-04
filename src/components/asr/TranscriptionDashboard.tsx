"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ASRSidebar from './ASRSidebar';
import ASRTopHeader from './ASRTopHeader';
import { useTranscription } from '@/context/TranscriptionContext';

export default function TranscriptionDashboard() {
    const { transcripts } = useTranscription();

    return (
        <div className="flex bg-asr-background-light dark:bg-asr-background-dark text-slate-900 dark:text-white h-screen overflow-hidden font-sans">
            <ASRSidebar />

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-asr-background-light dark:bg-asr-background-dark">
                <ASRTopHeader title="Panel de Control" />

                {/* Content Scroll Area */}
                <div className="flex-1 overflow-y-auto p-8">
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <div className="bg-white dark:bg-asr-surface-dark p-6 rounded-xl border border-slate-200 dark:border-asr-border-dark flex flex-col gap-2 shadow-sm transition-colors duration-300">
                            <div className="flex justify-between items-start">
                                <p className="text-sm font-medium text-slate-500 dark:text-asr-text-secondary">Total Transcripts</p>
                                <span className="material-symbols-outlined text-asr-primary bg-asr-primary/10 p-1 rounded">description</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{transcripts.length}</p>
                                <p className="text-xs text-green-500 font-medium flex items-center gap-1 mt-1">
                                    <span className="material-symbols-outlined text-sm">trending_up</span> +12% from last month
                                </p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-asr-surface-dark p-6 rounded-xl border border-slate-200 dark:border-asr-border-dark flex flex-col gap-2 shadow-sm transition-colors duration-300">
                            <div className="flex justify-between items-start">
                                <p className="text-sm font-medium text-slate-500 dark:text-asr-text-secondary">Hours Transcribed</p>
                                <span className="material-symbols-outlined text-asr-primary bg-asr-primary/10 p-1 rounded">schedule</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">842h</p>
                                <p className="text-xs text-green-500 font-medium flex items-center gap-1 mt-1">
                                    <span className="material-symbols-outlined text-sm">trending_up</span> +5% from last month
                                </p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-asr-surface-dark p-6 rounded-xl border border-slate-200 dark:border-asr-border-dark flex flex-col gap-2 shadow-sm transition-colors duration-300">
                            <div className="flex justify-between items-start">
                                <p className="text-sm font-medium text-slate-500 dark:text-asr-text-secondary">Avg. Sentiment</p>
                                <span className="material-symbols-outlined text-asr-primary bg-asr-primary/10 p-1 rounded">sentiment_satisfied</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">Positive</p>
                                <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-1">
                                    Based on last 30 days
                                </p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-asr-surface-dark p-6 rounded-xl border border-slate-200 dark:border-asr-border-dark flex flex-col gap-2 shadow-sm transition-colors duration-300">
                            <div className="flex justify-between items-start">
                                <p className="text-sm font-medium text-slate-500 dark:text-asr-text-secondary">Active Users</p>
                                <span className="material-symbols-outlined text-asr-primary bg-asr-primary/10 p-1 rounded">group</span>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">24</p>
                                <p className="text-xs text-green-500 font-medium flex items-center gap-1 mt-1">
                                    <span className="material-symbols-outlined text-sm">trending_up</span> +2 new this week
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Filters & Table Section */}
                    <div className="bg-white dark:bg-asr-surface-dark rounded-2xl border border-slate-200 dark:border-asr-border-dark shadow-sm overflow-hidden transition-colors duration-300">
                        {/* Filters Toolbar */}
                        <div className="p-4 border-b border-slate-200 dark:border-asr-border-dark flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mr-4">Recent Transcriptions</h3>
                                {/* Search Bar Moved Here */}
                                <div className="relative group mr-4">
                                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-asr-primary transition-colors text-[18px]">search</span>
                                    <input
                                        className="pl-9 pr-4 py-1.5 w-64 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:ring-asr-primary focus:border-asr-primary transition-all outline-none"
                                        placeholder="Search within transcripts..." type="text" />
                                </div>

                                <div className="flex items-center gap-2">
                                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-asr-text-secondary hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                                        <span>Date Range: Last 7 Days</span>
                                        <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
                                    </button>
                                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-asr-text-secondary hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                                        <span>Speaker: All</span>
                                        <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
                                    </button>
                                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-asr-text-secondary hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                                        <span>Sentiment: Any</span>
                                        <span className="material-symbols-outlined text-sm">keyboard_arrow_down</span>
                                    </button>
                                </div>
                            </div>
                            <button className="text-xs text-asr-primary font-medium hover:underline">Clear Filters</button>
                        </div>
                        {/* Data Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-5 dark:bg-black/20 border-b border-slate-200 dark:border-asr-border-dark">
                                        <th className="py-3 px-6 text-xs font-medium text-slate-500 dark:text-asr-text-secondary uppercase tracking-wider w-[35%]">Audio Name</th>
                                        <th className="py-3 px-6 text-xs font-medium text-slate-500 dark:text-asr-text-secondary uppercase tracking-wider">Status</th>
                                        <th className="py-3 px-6 text-xs font-medium text-slate-500 dark:text-asr-text-secondary uppercase tracking-wider">Duration</th>
                                        <th className="py-3 px-6 text-xs font-medium text-slate-500 dark:text-asr-text-secondary uppercase tracking-wider">Date</th>
                                        <th className="py-3 px-6 text-xs font-medium text-slate-500 dark:text-asr-text-secondary uppercase tracking-wider">Time</th>
                                        <th className="py-3 px-6 text-xs font-medium text-slate-500 dark:text-asr-text-secondary uppercase tracking-wider text-right">Source</th>
                                        <th className="py-3 px-6 text-xs font-medium text-slate-500 dark:text-asr-text-secondary uppercase tracking-wider text-center">Edit</th>
                                        <th className="py-3 px-4 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-asr-border-dark">
                                    {transcripts.length === 0 ? (
                                        <tr className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                                            <td colSpan={7} className="py-8 text-center text-sm text-slate-500 dark:text-asr-text-secondary">
                                                No transcriptions found. Upload a file to get started.
                                            </td>
                                        </tr>
                                    ) : (
                                        transcripts.map((item) => (
                                            <tr key={item.id} className="group hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="bg-slate-100 dark:bg-white/10 p-2 rounded-lg text-slate-600 dark:text-white transition-colors">
                                                            <span className="material-symbols-outlined text-xl">graphic_eq</span>
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-asr-primary transition-colors">{item.name}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 transition-colors">
                                                        <span className="text-xs font-medium text-slate-600 dark:text-asr-text-secondary">{item.status}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-sm text-slate-600 dark:text-asr-text-secondary font-variant-numeric tabular-nums">{item.duration}</td>
                                                <td className="py-4 px-6 text-sm text-slate-600 dark:text-asr-text-secondary font-variant-numeric tabular-nums">{item.date}</td>
                                                <td className="py-4 px-6 text-sm text-slate-600 dark:text-asr-text-secondary font-variant-numeric tabular-nums">{item.time || '--:--'}</td>
                                                <td className="py-4 px-6 text-right">
                                                    <div className="inline-flex items-center gap-2 text-slate-500 dark:text-asr-text-secondary">
                                                        {item.source}
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <Link href={`/asr/processing?id=${item.id}`} className="text-slate-400 hover:text-asr-primary transition-colors">
                                                        <span className="material-symbols-outlined text-lg">edit</span>
                                                    </Link>
                                                </td>
                                                <td className="py-4 px-4 text-right">
                                                    <button className="text-slate-400 hover:text-white transition-colors">
                                                        <span className="material-symbols-outlined">more_vert</span>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 border-t border-slate-200 dark:border-asr-border-dark flex items-center justify-between">
                            <p className="text-xs text-slate-500 dark:text-asr-text-secondary">Showing <span className="font-medium text-slate-900 dark:text-white">0</span> to <span className="font-medium text-slate-900 dark:text-white">0</span> of <span className="font-medium text-slate-900 dark:text-white">0</span> results</p>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-asr-border-dark text-slate-400 dark:text-asr-text-secondary hover:bg-slate-100 dark:hover:bg-white/5 cursor-not-allowed opacity-50">Previous</button>
                                <button className="px-3 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-asr-border-dark text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 cursor-not-allowed opacity-50">Next</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
