'use client';

// 3rd party libraries
import { motion } from "framer-motion";

export default function ColumnFadeInContainer({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}

        >
            {children}
        </motion.div>
    );
}