'use client';

import React, { useState } from 'react';

export default function LandingPage() {
    const [copied, setCopied] = useState(false);
    const installCmd = "npx backend-promax-skill init";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(installCmd);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#EDEDED] font-inter selection:bg-[#7928CA] selection:text-white">
            {/* Hero Section */}
            <section className="relative px-6 py-24 mx-auto max-w-7xl lg:px-8 flex flex-col items-center text-center">
                <div className="absolute top-0 left-1/2 -ml-[40rem] w-[80rem] h-[40rem] bg-purple-900/10 blur-3xl rounded-full pointer-events-none" />

                <div className="inline-flex items-center px-4 py-2 mb-8 text-sm font-medium text-[#00FF94] bg-[#00FF94]/10 rounded-full border border-[#00FF94]/20">
                    <span className="animate-pulse mr-2">●</span> v2.0 Extreme Detail Released
                </div>

                <h1 className="text-5xl font-bold tracking-tight sm:text-7xl font-mono mb-6">
                    The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF94] to-[#7928CA]">Backend Brain</span><br />
                    For AI Coding Agents.
                </h1>

                <p className="max-w-2xl text-lg leading-8 text-gray-400 mb-10">
                    Transform Claude, Cursor, and Windsurf into <strong>Senior Backend Architects</strong>.
                    100+ Industry Rules. Intelligent System Design. Zero Hallucinations.
                </p>

                {/* Terminal Command */}
                <div className="relative group cursor-pointer" onClick={copyToClipboard}>
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#00FF94] to-[#7928CA] rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative flex items-center bg-black border border-gray-800 rounded-lg px-6 py-4 font-mono text-lg">
                        <span className="text-[#00FF94] mr-2">$</span>
                        <span className="flex-1 text-gray-200">{installCmd}</span>
                        <div className="text-gray-500 text-sm ml-4">
                            {copied ? <span className="text-[#00FF94]">COPIED!</span> : "COPY"}
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Grid (Bento) */}
            <section className="px-6 py-20 mx-auto max-w-7xl lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Card 1 */}
                    <div className="p-8 bg-[#111111] border border-gray-800 rounded-2xl hover:border-[#7928CA]/50 transition duration-300">
                        <div className="w-12 h-12 mb-4 bg-[#7928CA]/20 rounded-lg flex items-center justify-center text-2xl">🧠</div>
                        <h3 className="text-xl font-bold font-mono mb-2">100+ Industry Rules</h3>
                        <p className="text-gray-400">Fintech, Healthcare, SaaS, Web3. We have detailed reasoning logic for every domain.</p>
                    </div>

                    {/* Card 2 */}
                    <div className="p-8 bg-[#111111] border border-gray-800 rounded-2xl hover:border-[#00FF94]/50 transition duration-300">
                        <div className="w-12 h-12 mb-4 bg-[#00FF94]/20 rounded-lg flex items-center justify-center text-2xl">⚡</div>
                        <h3 className="text-xl font-bold font-mono mb-2">System Design Engine</h3>
                        <p className="text-gray-400">Generates complete architecture reports (Stack, DB, Security) in seconds.</p>
                    </div>

                    {/* Card 3 */}
                    <div className="p-8 bg-[#111111] border border-gray-800 rounded-2xl hover:border-[#FF0080]/50 transition duration-300">
                        <div className="w-12 h-12 mb-4 bg-[#FF0080]/20 rounded-lg flex items-center justify-center text-2xl">💾</div>
                        <h3 className="text-xl font-bold font-mono mb-2">Architecture Persistence</h3>
                        <p className="text-gray-400">Auto-saves decisions to <code>BACKEND_MASTER.md</code>. Your AI never forgets the plan.</p>
                    </div>
                </div>
            </section>

            {/* Agents Support */}
            <section className="px-6 py-20 bg-[#050505] border-t border-gray-900">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-bold font-mono mb-12">Supported Agents</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {["Antigravity", "Cursor", "Claude", "Windsurf", "Trae", "GitHub Copilot", "Gemini", "Roo Code"].map((agent) => (
                            <span key={agent} className="px-6 py-2 bg-[#111111] border border-gray-800 rounded-full text-gray-300 hover:text-white hover:border-[#7928CA] transition">
                                {agent}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 text-center text-gray-600 text-sm border-t border-gray-900">
                <p>Backend Pro Max Skill v2.0 © 2026 Odin from Dsoft Team</p>
            </footer>
        </div>
    );
}
