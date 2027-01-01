import type { ReactNode } from "react";

// layout components
import ColumnFadeInContainer from "@/components/layouts/containers/column-fadein-container";
import ContentDivider from "@/components/widgets/content-divider";
import CursiveHeader from "@/components/layouts/headers/cursive-header";
import PageBody from "@/components/layouts/containers/page-body";
import PageMainHeader from "@/components/layouts/headers/page-main-header";
import Paragraph from "@/components/layouts/containers/paragraph";

// icons
import { Atom, Braces, Coffee, CodeXml, FileCode2, Palette, Terminal } from "lucide-react";
import { FaAws, FaDocker, FaGoogle, FaLinux } from "react-icons/fa6";
import { SiAnthropic, SiGithubcopilot, SiGooglegemini, SiNextdotjs, SiVuedotjs } from "react-icons/si";

/**
 * Renders a responsive two-column page body section.
 *
 * @param children - The content to render inside the section.
 * @returns JSX element representing the home body section.
 */
function PageBodySectionTwoCols({ children }: { children: ReactNode }) {
    return (
        <section className="block sm:grid sm:gap-2 sm:grid-cols-2">
            {children}
        </section>
    );
}

/**
 * Home page component for the Cyan JPX Portfolio application.
 * Serves as the landing page displaying a welcome message and navigation instructions.
 *
 * @returns JSX element representing the home page view.
 */

export default function Home() {
    return (
        <>
            <PageMainHeader>Cyan JPX Portfolio</PageMainHeader>
            <PageBody>
                <Paragraph>Welcome to portfolio home page of CyanJPX.</Paragraph>
                <Paragraph>Feel free to use the menu to visit the different sections.</Paragraph>
                <ContentDivider />
                <PageBodySectionTwoCols>
                    <ColumnFadeInContainer>
                        <aside>
                            <CursiveHeader text="About me" />
                            <Paragraph>
                                I am a full stack software engineer who work with traditional coding workflows, as well as with A.I. agentic work style.
                            </Paragraph>
                            <Paragraph>I build responsive and user-friendly web and mobile apps!</Paragraph>
                            <Paragraph>My tech toolbox:</Paragraph>
                            <ul className="flex flex-col gap-2 py-4 flex-wrap">
                                <li className="flex items-center gap-2">
                                    <Atom className="size-5" aria-hidden="true" />
                                    React.js <span className="text-lime-400">|</span> <SiNextdotjs className="size-5" aria-hidden="true" /> Next.js <span className="text-lime-300">|</span> <SiVuedotjs className="size-5" aria-hidden="true" /> Vue.js
                                </li>
                                <li className="flex items-center gap-2">
                                    <CodeXml className="size-5" aria-hidden="true" />
                                    JavaScript <span className="text-lime-400">|</span> <Braces className="size-5" aria-hidden="true" /> TypeScript
                                </li>
                                <li className="flex items-center gap-2">
                                    <Terminal className="size-5" aria-hidden="true" />
                                    Python <span className="text-lime-400">|</span> <Coffee className="size-5" aria-hidden="true" /> Java
                                </li>
                                <li className="flex items-center gap-2">
                                    <FileCode2 className="size-5" aria-hidden="true" />
                                    HTML5 <span className="text-lime-400">|</span> <Palette className="size-5" aria-hidden="true" />
                                    CSS3 <span className="text-lime-400">|</span> <FaGoogle className="size-5" aria-hidden="true" /> Material Design
                                </li>
                                <li className="flex items-center gap-2">
                                    <FaLinux className="size-5" aria-hidden="true" />
                                    Linux <span className="text-lime-400">|</span> <FaDocker className="size-5" aria-hidden="true" /> Docker <span className="text-lime-300">|</span> <FaAws className="size-5" aria-hidden="true" /> AWS
                                </li>
                                <li className="flex items-center gap-2">
                                    <SiGithubcopilot className="size-5" aria-hidden="true" /> Copilot <span className="text-lime-400">|</span> <SiAnthropic className="size-5" aria-hidden="true" /> Claude <span className="text-lime-400">|</span> <SiGooglegemini className="size-5" aria-hidden="true" /> Gemini
                                </li>
                            </ul>
                            <ContentDivider className="sm:hidden" />
                        </aside>
                    </ColumnFadeInContainer>
                    <div>
                        <ColumnFadeInContainer>
                            <CursiveHeader text="Nijijourney" />
                            <Paragraph>I am practicing prompting using Nijijourney.</Paragraph>
                            <ContentDivider />
                        </ColumnFadeInContainer>
                        <ColumnFadeInContainer>
                            <CursiveHeader text="Music" />
                            <Paragraph>J-Pop from modern to Showa.</Paragraph>
                            <ContentDivider />
                        </ColumnFadeInContainer>
                        <ColumnFadeInContainer>
                            <CursiveHeader text="Photography" />
                            <Paragraph>DSLR photos of super and hyper cars.</Paragraph>
                            <ContentDivider />
                        </ColumnFadeInContainer>
                        <ColumnFadeInContainer>
                            <CursiveHeader text="Blog" />
                            <Paragraph>Some small projects.</Paragraph>
                        </ColumnFadeInContainer>
                    </div>
                </PageBodySectionTwoCols>
            </PageBody >
        </>
    );
}
