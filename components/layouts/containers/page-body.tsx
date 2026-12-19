import { ReactNode } from "react";

/**
 * Page body for regular pages 
 */
export default function PageBody({ padding, children }: { padding?: string, children: ReactNode }) {
    return <div className={`text-xl font-body bg-stone-900 light:bg-white ${padding ? padding : "p-5 sm:p-6"}`}>
        {children}
    </div>
}
