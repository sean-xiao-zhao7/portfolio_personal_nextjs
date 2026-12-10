import PageBody from "@/components/layouts/containers/page-body";
import PageMainHeader from "@/components/layouts/headers/page-main-header";
import { AutoCompleteWidget } from "@/components/blog-items/autocomplete";
import { autoCompleteFetchHandler, autoCompleteOnSelectHandler } from "../../actions/server-actions"
import ContentDivider from "@/components/widgets/content-divider";
import PageHeaderH2 from "@/components/layouts/headers/page-header-h2";

export default function BlogPage() {

    return <>
        <PageMainHeader>Blog</PageMainHeader>
        <PageBody>
            <PageHeaderH2>Autocomplete test</PageHeaderH2>
            <ContentDivider />
            <AutoCompleteWidget fetchResults={autoCompleteFetchHandler} onSelect={autoCompleteOnSelectHandler} />
        </PageBody>
    </>
}