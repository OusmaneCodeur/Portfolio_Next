"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-white shadow py-4 px-6 flex justify-between items-center">
            {/* Logo */}
            <h1 className="font-bold text-xl text-black">Mon Portfolio</h1>

            {/* Liens */}
            <ul className="flex gap-6 text-black font-medium">
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/About">À propos</Link></li>
                <li><Link href="/Projects">Projets</Link></li>
                <li><Link href="/Contact">Contact</Link></li>
            </ul>
        </nav>
    );
}
