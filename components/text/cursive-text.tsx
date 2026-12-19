import { ReactNode } from "react";

export default function CursiveText({
    fontSize = "",
    children,
}: {
    fontSize?: string;
    children: ReactNode;
}) {
    return <span className={`font-header ${fontSize} text-shadow-sm`}>{children}</span>;
}
