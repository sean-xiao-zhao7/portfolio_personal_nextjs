/**
 * Renders a horizontal divider with configurable spacing and color classes.
 *
 * @param mt - Tailwind margin-top class. Defaults to "mt-4".
 * @param mb - Tailwind margin-bottom class. Defaults to "mb-4".
 * @param mdmt - Tailwind medium-screen margin-top class. Defaults to "md:mt-8".
 * @param mdmb - Tailwind medium-screen margin-bottom class. Defaults to "md:mb-8".
 * @param className - Optional additional classes for the divider.
 */
export default function ContentDivider({
    mt = "mt-4",
    mb = "mb-4",
    mdmt = "md:mt-8",
    mdmb = "md:mb-8",
    className = "",
}: {
    mt?: string;
    mb?: string;
    mdmt?: string;
    mdmb?: string;
    className?: string;
}) {
    return (
        <>
            <hr
                className={`${mt} ${mb} ${mdmt} ${mdmb} text-lime-700 light:text-lime-300 ${className}`}
            />
        </>
    );
}
