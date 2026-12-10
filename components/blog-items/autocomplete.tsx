'use client';

import { useEffect, useId, useRef, useState } from 'react';

export type CommandItem = {
    id: string;
    label: string;
    category: 'Airport' | 'Card Benefit' | 'Action';
    subtitle?: string;
}

type CommandPaletteProps = {
    fetchResults: (query: string, signal: AbortSignal) => Promise<CommandItem[]>;
    onSelect: (item: CommandItem) => void;
}

export function CommandPalette({ fetchResults, onSelect }: CommandPaletteProps) {
    const [query, setQuery] = useState('');
    const [items, setItems] = useState<CommandItem[]>([]);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const listboxId = useId();
    const inputRef = useRef<HTMLInputElement>(null);

    // Debounced async fetch with AbortController cancellation
    useEffect(() => {
        const trimmed = query.trim();
        if (!trimmed) {
            setItems([]);
            setIsOpen(false);
            setIsLoading(false);
            setError(null);
            setActiveIndex(-1);
            return;
        }

        const controller = new AbortController();
        setIsLoading(true);
        setError(null);

        const timer = window.setTimeout(async () => {
            try {
                const results = await fetchResults(trimmed, controller.signal);
                if (!controller.signal.aborted) {
                    setItems(results);
                    setActiveIndex(results.length > 0 ? 0 : -1);
                    setIsOpen(true);
                    setIsLoading(false);
                }
            } catch (err) {
                if ((err as Error).name !== 'AbortError') {
                    setError('Unable to load suggestions. Try again.');
                    setItems([]);
                    setIsOpen(true);
                    setIsLoading(false);
                }
            }
        }, 250);

        return () => {
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [query, fetchResults]);

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Escape') {
            setIsOpen(false);
            setActiveIndex(-1);
            return;
        }

        if (!isOpen || items.length === 0) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % items.length);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
        } else if (e.key === 'Enter' && activeIndex >= 0) {
            e.preventDefault();
            const selected = items[activeIndex];
            onSelect(selected);
            setQuery(selected.label);
            setIsOpen(false);
        }
    }

    const activeOptionId =
        isOpen && activeIndex >= 0 ? `${listboxId}-option-${items[activeIndex].id}` : undefined;

    return (
        <div className="relative w-full max-w-lg">
            <label htmlFor={`${listboxId}-input`} className="block text-sm font-medium text-zinc-200 mb-1.5">
                Search destinations or actions
            </label>

            <input
                ref={inputRef}
                id={`${listboxId}-input`}
                type="text"
                role="combobox"
                aria-expanded={isOpen}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={activeOptionId}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => items.length > 0 && setIsOpen(true)}
                onKeyDown={handleKeyDown}
                placeholder="Type an airport, lounge, or card benefit..."
                className="w-full min-h-11 px-3.5 rounded-xl bg-zinc-900 text-zinc-100 placeholder:text-zinc-400 border border-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            />

            {isLoading && (
                <p role="status" className="mt-1.5 text-xs text-zinc-400">
                    Searching...
                </p>
            )}

            {isOpen && (
                <ul
                    id={listboxId}
                    role="listbox"
                    className="mt-2 max-h-72 overflow-y-auto rounded-xl bg-zinc-900 border border-zinc-600 divide-y divide-zinc-800 shadow-xl"
                >
                    {error ? (
                        <li className="p-3.5 text-sm text-rose-400" role="alert">
                            {error}
                        </li>
                    ) : items.length === 0 ? (
                        <li className="p-3.5 text-sm text-zinc-400">
                            No matching results for &ldquo;{query}&rdquo;
                        </li>
                    ) : (
                        items.map((item, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <li
                                    key={item.id}
                                    id={`${listboxId}-option-${item.id}`}
                                    role="option"
                                    aria-selected={isActive}
                                    onMouseEnter={() => setActiveIndex(idx)}
                                    onMouseDown={(e) => {
                                        // Prevent input blur before selection fires
                                        e.preventDefault();
                                        onSelect(item);
                                        setQuery(item.label);
                                        setIsOpen(false);
                                    }}
                                    className={`flex items-center justify-between min-h-11 px-3.5 py-2.5 cursor-pointer ${isActive ? 'bg-indigo-500/20 text-white' : 'text-zinc-200 hover:bg-zinc-800'
                                        }`}
                                >
                                    <div>
                                        <div className="text-sm font-medium">{item.label}</div>
                                        {item.subtitle && <div className="text-xs text-zinc-400">{item.subtitle}</div>}
                                    </div>
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-600">
                                        {item.category}
                                    </span>
                                </li>
                            );
                        })
                    )}
                </ul>
            )}
        </div>
    );
}