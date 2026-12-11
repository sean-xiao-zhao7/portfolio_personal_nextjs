import { ReactNode } from "react";

/**
 * Page header for home page or pages with emphasis 
 */
export default function PageHeaderH2({ children }: { children: ReactNode }) {
    return <h2 className="font-body text-2xl sm:text-2xl mb-4">
        {children}
    </h2>
}