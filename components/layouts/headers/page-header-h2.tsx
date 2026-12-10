import { ReactNode } from "react";

/**
 * Page header for home page or pages with emphasis 
 */
export default function PageHeaderH2({ children }: { children: ReactNode }) {
    return <h2 className="font-body text-3xl sm:text-4xl">
        {children}
    </h2>
}