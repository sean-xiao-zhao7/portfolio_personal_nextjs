import PageBody from "@/components/layouts/containers/page-body";
import PageMainHeader from "@/components/layouts/headers/page-main-header";
import PageHeaderH2 from "@/components/layouts/headers/page-header-h2";
import BlogItemSection from "@/components/blog-items/blog-item-section";

import { AutoCompleteWidget } from "@/components/blog-items/autocomplete";
import { autoCompleteFetchHandler, autoCompleteOnSelectHandler } from "../../actions/server-actions"
import BlogItemSectionBody from "@/components/blog-items/blog-item-section-body";

export default function BlogPage() {

    return <>
        <PageMainHeader>Blog</PageMainHeader>
        <PageBody>
            <BlogItemSection>
                <PageHeaderH2> Autocomplete test</PageHeaderH2>
                <BlogItemSectionBody>
                    <AutoCompleteWidget fetchResults={autoCompleteFetchHandler} onSelect={autoCompleteOnSelectHandler} />
                </BlogItemSectionBody>
            </BlogItemSection>
        </PageBody>
    </>
}