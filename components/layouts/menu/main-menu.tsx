'use client';

import { Dispatch, SetStateAction } from "react";

// icons
import {
    Bot,
    Music,
    FileUser,
    House,
    Pencil,
    Camera,
    MenuIcon,
} from "lucide-react";

// custom components
import ModeSwitcher from "@/components/widgets/mode-switcher";
import MainMenuItem from "@/components/layouts/menu/main-menu-item";

/**
 * Left sidebar menu.
 */
export default function MainMenu({
    currentColorMode,
    setColorMode,
    showMobileMenu,
    setShowMobileMenu,
}: {
    currentColorMode: string;
    setColorMode: Dispatch<SetStateAction<string>>;
    showMobileMenu: boolean;
    setShowMobileMenu: Dispatch<SetStateAction<boolean>>
}) {
    // dark mode logic
    const iconOutlineColor =
        currentColorMode === "dark" ? "var(--green)" : "black";
    const iconFillColor =
        currentColorMode === "dark" ? undefined : "var(--green)";
    const modeSwitcherHandler = () => {
        setColorMode((prevState) => (prevState === "light" ? "dark" : "light"));
    };

    return (
        <nav>
            <ul className="fixed hidden md:grid grid-rows-auto w-60 h-full bg-stone-950 light:bg-stone-100 light:border-r light:border-stone-200">
                <MainMenuItem
                    href="/"
                    icon={
                        <House
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Home
                </MainMenuItem>
                <MainMenuItem
                    href="/ai"
                    icon={
                        <Bot
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Nijijourney
                </MainMenuItem>
                <MainMenuItem
                    href="/music"
                    icon={
                        <Music
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Music
                </MainMenuItem>
                <MainMenuItem
                    href="/photo"
                    icon={
                        <Camera
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Photography
                </MainMenuItem>
                <MainMenuItem
                    href="/blog"
                    icon={
                        <Pencil
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Blog
                </MainMenuItem>
                <ModeSwitcher
                    text={currentColorMode === "dark" ? "Light" : "Dark"}
                    modeSwitchHandler={modeSwitcherHandler}
                    on={currentColorMode === "dark"}
                />
            </ul>
            <ul
                className={`mobile-menu ${showMobileMenu ? 'fixed' : 'hidden'} z-10 min-h-screen pb-10 flex flex-col items-center bg-stone-950 light:bg-stone-100 light:border-r light:border-stone-200`}
            >
                <div className="pt-4">
                    <MenuIcon
                        fill={iconFillColor}
                        color={iconOutlineColor}
                        size={30}
                    />
                </div>
                <MainMenuItem
                    href="/"
                    icon={
                        <House
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Home
                </MainMenuItem>
                <MainMenuItem
                    href="/cv"
                    icon={
                        <FileUser
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    C.V.
                </MainMenuItem>
                <MainMenuItem
                    href="/music"
                    icon={
                        <Music
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Music
                </MainMenuItem>
                <MainMenuItem
                    href="/photo"
                    icon={
                        <Camera
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Photography
                </MainMenuItem>
                <MainMenuItem
                    href="/ai"
                    icon={
                        <Bot
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    A.I.
                </MainMenuItem>
                <MainMenuItem
                    href="/blog"
                    icon={
                        <Pencil
                            fill={iconFillColor}
                            color={iconOutlineColor}
                            size={30}
                        />
                    }
                >
                    Blog
                </MainMenuItem>
                <ModeSwitcher
                    text={currentColorMode === "dark" ? "Light" : "Dark"}
                    modeSwitchHandler={modeSwitcherHandler}
                    on={currentColorMode === "dark"}
                />
            </ul>
            <div
                className="flex md:hidden fixed px-2 py-5 z-0 bg-stone-800 light:bg-stone-50 light:border-b light:border-stone-100"
                onClick={() => setShowMobileMenu(true)}
            >
                <MenuIcon
                    fill={iconFillColor}
                    color={iconOutlineColor}
                    size={40}
                />
            </div>
        </nav>
    );
}
