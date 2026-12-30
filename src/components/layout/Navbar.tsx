"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <header className="border-b border-gray-200 bg-white">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold">BoardGenie</Link>
                <ul className="flex items-center gap-6">
                    <li>
                        <Link
                            href="/"
                            className={pathname === "/" ? "font-bold underline" : "hover-underline"}>Chat</Link>
                    </li>
                    <li>
                        <Link
                            href="/collection"
                            className={pathname === "/collection" ? "font-bold underline" : "hover-underline"}>Mijn
                            spellenkast</Link>
                    </li>
                    <li>
                        <Link
                            href="/wishlist"
                            className={pathname === "/wishlist" ? "font-bold underline" : "hover-underline"}>Wensenlijst</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}