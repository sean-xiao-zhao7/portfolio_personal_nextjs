import PageBody from "@/components/layouts/containers/page-body";
import PageMainHeader from "@/components/layouts/headers/page-main-header";

import { CommandItem, CommandPalette } from "@/components/blog-items/autocomplete";

export default function BlogPage() {

    const fetchResultsHandler = async (query: string, signal: AbortSignal) => {
        'use server';

        return [];
    };
    const onSelectHandler = async (item: CommandItem) => {
        'use server';
    };

    return <>
        <PageMainHeader>Blog</PageMainHeader>
        <PageBody>
            <CommandPalette fetchResults={fetchResultsHandler} onSelect={onSelectHandler} />
        </PageBody>
    </>
}