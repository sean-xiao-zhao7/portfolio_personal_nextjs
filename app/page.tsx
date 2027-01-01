// layout components
import ColumnFadeInContainer from "@/components/layouts/containers/column-fadein-container";
import Container from "@/components/layouts/containers/container";
import PageBody from "@/components/layouts/containers/page-body";
import PageMainHeader from "@/components/layouts/headers/page-main-header";
import CursiveText from "@/components/text/cursive-text";
import ContentDivider from "@/components/widgets/content-divider";

// icons
import { Atom, Braces, Coffee, CodeXml, FileCode2, Palette, Terminal } from "lucide-react";
import { FaAws, FaDocker, FaGoogle, FaLinux } from "react-icons/fa6";
import { SiAnthropic, SiGithubcopilot, SiGooglegemini, SiNextdotjs, SiVuedotjs } from "react-icons/si";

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
                <p>Welcome to portfolio home page of CyanJPX.</p>
                <p className="pt-2 sm:pt-0">Feel free to use the menu to visit the different sections.</p>
                <ContentDivider />
                <section className="block sm:grid sm:gap-2 sm:grid-cols-2">
                    <aside>
                        <ColumnFadeInContainer>
                            <Container margin="mb-4">
                                <CursiveText fontSize={"text-5xl"}>About me</CursiveText>
                            </Container>
                            <p className="mt-2 mb-4 sm:mt-0">
                                I am a full stack software engineer who work with traditional coding workflows, as well as with A.I. agentic work style. I build
                                responsive and user-friendly web and mobile apps!
                            </p>
                            <p>My tech toolbox:</p>
                            <ul className="flex flex-col gap-2 py-4">
                                <li className="flex items-center gap-2">
                                    <Atom className="size-5 shrink-0" aria-hidden="true" />
                                    React.js <span className="text-lime-400">|</span> <SiNextdotjs className="size-5 shrink-0" aria-hidden="true" /> Next.js <span className="text-lime-300">|</span> <SiVuedotjs className="size-5 shrink-0" aria-hidden="true" /> Vue.js
                                </li>
                                <li className="flex items-center gap-2">
                                    <CodeXml className="size-5 shrink-0" aria-hidden="true" />
                                    JavaScript <span className="text-lime-400">|</span> <Braces className="size-5 shrink-0" aria-hidden="true" /> TypeScript
                                </li>
                                <li className="flex items-center gap-2">
                                    <Terminal className="size-5 shrink-0" aria-hidden="true" />
                                    Python <span className="text-lime-400">|</span> <Coffee className="size-5 shrink-0" aria-hidden="true" /> Java
                                </li>
                                <li className="flex items-center gap-2">
                                    <FileCode2 className="size-5 shrink-0" aria-hidden="true" />
                                    HTML5 <span className="text-lime-400">|</span> <Palette className="size-5 shrink-0" aria-hidden="true" />
                                    CSS3 <span className="text-lime-400">|</span> <FaGoogle className="size-5 shrink-0" aria-hidden="true" /> Material Design
                                </li>
                                <li className="flex items-center gap-2">
                                    <FaLinux className="size-5 shrink-0" aria-hidden="true" />
                                    Linux <span className="text-lime-400">|</span> <FaDocker className="size-5 shrink-0" aria-hidden="true" /> Docker <span className="text-lime-300">|</span> <FaAws className="size-5 shrink-0" aria-hidden="true" /> AWS
                                </li>
                                <li className="flex items-center gap-2">
                                    <SiGithubcopilot className="size-5 shrink-0" aria-hidden="true" /> Copilot <span className="text-lime-400">|</span> <SiAnthropic className="size-5 shrink-0" aria-hidden="true" /> Claude <span className="text-lime-400">|</span> <SiGooglegemini className="size-5 shrink-0" aria-hidden="true" /> Gemini
                                </li>
                            </ul>
                        </ColumnFadeInContainer>
                    </aside>
                    <div>
                        <ColumnFadeInContainer>
                            <Container margin="mb-4">
                                <CursiveText fontSize={"text-5xl"}>Nijijourney</CursiveText>
                            </Container>
                            <p>I am practicing prompting using Nijijourney.</p>
                            <ContentDivider />
                        </ColumnFadeInContainer>
                        <ColumnFadeInContainer>
                            <Container margin="mb-4">
                                <CursiveText fontSize={"text-5xl"}>Music</CursiveText>
                            </Container>
                            <p>J-Pop from modern to Showa.</p>
                            <ContentDivider />
                        </ColumnFadeInContainer>
                        <ColumnFadeInContainer>
                            <Container margin="mb-4">
                                <CursiveText fontSize={"text-5xl"}>Photography</CursiveText>
                            </Container>
                            <p>DSLR photos of super and hyper cars.</p>
                            <ContentDivider />
                        </ColumnFadeInContainer>
                        <ColumnFadeInContainer>
                            <Container margin="mb-6 md:mb-4">
                                <CursiveText fontSize={"text-5xl"}>Blog</CursiveText>
                            </Container>
                            <p>Some small projects.</p>
                        </ColumnFadeInContainer>
                    </div>
                </section>
            </PageBody>
        </>
    );
}
