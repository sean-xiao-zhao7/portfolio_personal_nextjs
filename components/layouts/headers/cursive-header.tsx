// layout components
import CursiveText from "@/components/text/cursive-text";
import Container from "@/components/layouts/containers/container";

/**
 * Renders a cursive header inside a container.
 *
 * @param text - The header text to display.
 * @param fontSize - Tailwind font-size class. Defaults to "text-5xl".
 */
export default function CursiveHeader({
    text,
    fontSize = "text-5xl",
}: {
    text: string;
    fontSize?: string;
}) {
    return (
        <Container>
            <CursiveText fontSize={fontSize}>{text}</CursiveText>
        </Container>
    );
}