export default function Paragraph({ children, className }: { children: React.ReactNode; className?: string }) {
    return <p className={`pt-2 sm:pt-0 ${className}`}>{children}</p>;
}