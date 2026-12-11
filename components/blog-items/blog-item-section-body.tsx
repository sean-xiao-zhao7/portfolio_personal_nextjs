export default function BlogItemSectionBody({ children }: { children: React.ReactNode }) {
    return <div className="bg-white dark:bg-stone-800 p-4">
        {children}
    </div>
}