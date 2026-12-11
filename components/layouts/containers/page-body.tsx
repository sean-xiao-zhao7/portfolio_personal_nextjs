import { ReactNode } from "react";

/**
 * Page body for regular pages 
 */
export default function PageBody({ padding, children }: { padding?: string, children: ReactNode }) {
    return <div className={`text-xl p-0 py-6 sm:p-6 font-body bg-stone-900 light:bg-white ${padding}`}>
        {children}
    </div>
}
