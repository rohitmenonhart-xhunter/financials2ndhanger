'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

export function SearchBar({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<{ text: string; sectionId: string; sectionTitle: string }[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => { setMounted(true); }, []);

    const search = useCallback((q: string) => {
        setQuery(q);
        if (q.length < 2) { setResults([]); return; }
        const container = containerRef.current;
        if (!container) return;
        const sections = container.querySelectorAll('[data-section]');
        const found: { text: string; sectionId: string; sectionTitle: string }[] = [];
        sections.forEach((section) => {
            const sectionId = section.getAttribute('data-section') || '';
            const titleEl = section.querySelector('h2, h3');
            const sectionTitle = titleEl?.textContent || `Section ${sectionId}`;
            const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {
                const text = node.textContent || '';
                const lower = text.toLowerCase();
                const idx = lower.indexOf(q.toLowerCase());
                if (idx !== -1 && text.trim().length > 5) {
                    const start = Math.max(0, idx - 40);
                    const end = Math.min(text.length, idx + q.length + 40);
                    const snippet = (start > 0 ? '...' : '') + text.slice(start, end).trim() + (end < text.length ? '...' : '');
                    found.push({ text: snippet, sectionId, sectionTitle });
                    if (found.length >= 15) return;
                }
            }
        });
        setResults(found);
    }, [containerRef]);

    const jumpToSection = (sectionId: string) => {
        const container = containerRef.current;
        if (!container) return;
        const target = container.querySelector(`[data-section="${sectionId}"]`);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setIsOpen(false);
        setQuery('');
        setResults([]);
    };

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen((prev) => !prev);
                setTimeout(() => inputRef.current?.focus(), 100);
            }
            if (e.key === 'Escape') { setIsOpen(false); setQuery(''); setResults([]); }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <>
            {/* Trigger button — rendered via portal into document.body so it is not clipped by overflow container */}
            <button
                onClick={() => { setIsOpen(true); setTimeout(() => inputRef.current?.focus(), 100); }}
                style={{ position: 'fixed', top: 16, right: 16, zIndex: 9999 }}
                className="neo-card-flat px-3 py-1.5 flex items-center gap-2 hover:shadow-[3px_3px_0px_#1A1A1A] transition-all cursor-pointer bg-white border-2 border-[#1A1A1A]"
            >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                <span className="font-mono text-[8px] tracking-wider text-[#8A8A8A] hidden sm:inline">SEARCH</span>
                <span className="font-mono text-[7px] text-[#8A8A8A] border border-[#E0DCD4] px-1 py-0.5 hidden sm:inline">Ctrl+K</span>
            </button>

            {/* Search overlay */}
            {isOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 10000 }} className="bg-black/30 backdrop-blur-sm flex items-start justify-center pt-[10vh]" onClick={() => setIsOpen(false)}>
                    <div className="w-full max-w-2xl mx-4 neo-card-flat bg-white shadow-[6px_6px_0px_#1A1A1A] border-2 border-[#1A1A1A]" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center gap-3 p-4 border-b-2 border-[#1A1A1A]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF3366" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                            <input
                                ref={inputRef}
                                value={query}
                                onChange={(e) => search(e.target.value)}
                                placeholder="Search terms, metrics, formulas..."
                                className="flex-1 font-body text-sm text-[#1A1A1A] bg-transparent outline-none placeholder:text-[#8A8A8A]"
                            />
                            <button onClick={() => setIsOpen(false)} className="font-mono text-[8px] text-[#8A8A8A] border border-[#E0DCD4] px-2 py-1">ESC</button>
                        </div>
                        {results.length > 0 && (
                            <div className="max-h-[50vh] overflow-y-auto">
                                {results.map((r, i) => (
                                    <button key={i} onClick={() => jumpToSection(r.sectionId)} className="w-full text-left px-4 py-3 border-b border-[#E0DCD4] hover:bg-[#F5F0E8] transition-colors">
                                        <span className="font-mono text-[7px] tracking-wider text-[#FF3366] block">{r.sectionTitle}</span>
                                        <span className="font-body text-[11px] text-[#4A4A4A] block mt-0.5">{r.text}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                        {query.length >= 2 && results.length === 0 && (
                            <div className="px-4 py-6 text-center"><span className="font-mono text-[9px] text-[#8A8A8A]">No results found for &quot;{query}&quot;</span></div>
                        )}
                        {query.length < 2 && (
                            <div className="px-4 py-6 text-center"><span className="font-mono text-[9px] text-[#8A8A8A]">Type at least 2 characters to search across all sections</span></div>
                        )}
                    </div>
                </div>
            )}
        </>,
        document.body
    );
}
