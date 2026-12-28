import Link from "next/link";

export default function Navbar() {
    return (
        <header className="border-b border-gray-200 bg-white">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold">BoardGenie</Link>
                <ul className="flex items-center gap-6">
                    <li>
                        <Link href="/" className="hover:text-blue-600">Chat</Link>
                    </li>
                    <li>
                        <Link href="/collection" className="hover:text-blue-600">Mijn spellenkast</Link>
                    </li>
                    <li>
                        <Link href="/wishlist" className="hover:text-blue-600">Wensenlijst</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}