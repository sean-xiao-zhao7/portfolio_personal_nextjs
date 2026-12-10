export type AutoCompleteItem = {
    id: string;
    label: string;
    category: 'Airport' | 'Card Benefit' | 'Action';
    subtitle?: string;
}

export type AutoCompleteItemProps = {
    fetchResults: (query: string, signal: AbortSignal) => Promise<AutoCompleteItem[]>;
    onSelect: (item: AutoCompleteItem) => void;
}
