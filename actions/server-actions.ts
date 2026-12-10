import { AutoCompleteItem } from '@/types/types';

export const autoCompleteFetchHandler = async (query: string, signal: AbortSignal) => {
    'use server';

    return [];
};
export const autoCompleteOnSelectHandler = async (item: AutoCompleteItem) => {
    'use server';
};