export default function BlogItemSection({ children }: { children: React.ReactNode }) {
    return <section className="bg-stone-50 dark:bg-stone-900 p-4 border border-stone-100">
        {children}
    </section>
};