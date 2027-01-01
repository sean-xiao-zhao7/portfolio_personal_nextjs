"use client";

import { ReactNode, useState } from "react";

// fonts
import { PT_Serif, Birthstone } from "next/font/google";

// custom components
import MainMenu from "@/components/layouts/menu/main-menu";

// styles
import "./styles.css";

// init fonts
const fontBody = PT_Serif({
    weight: ["700", "400"],
    variable: "--font-body",
});

const fontHeader = Birthstone({
    weight: ["400"],
    variable: "--font-header",
});

/**
 * Root layout that allows switching between dark/light mode.
 */
export default function ColorModeLayout({ children }: { children: ReactNode }) {
    // overall dark mode control
    const [colorMode, setColorMode] = useState("light");

    // mobile menu show/hide handler
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const hideMobileMenuHandler = () => {
        if (showMobileMenu) setShowMobileMenu(false);
    }

    return (
        <html lang="en" className={colorMode}>
            <body
                className={`w-full relative flex flex-col md:flex-row ${fontBody.variable} ${fontHeader.variable} antialiased light:bg-white light:text-black`}
            >
                <MainMenu
                    currentColorMode={colorMode}
                    setColorMode={setColorMode}
                    showMobileMenu={showMobileMenu}
                    setShowMobileMenu={setShowMobileMenu}
                />
                <main className="w-full ml-0 md:ml-60" onClick={hideMobileMenuHandler}>{children}</main>
            </body>
        </html>
    );
}
