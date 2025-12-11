"use client";

import AboutMe from "./_components/AboutMe";
import Skills from "./_components/Skills";

export default function AboutPage() {
    return (

        <div className="px-6 py-14 max-w-5xl mx-auto space-y-16">
            <div className="text-center space-y-3">
                <h1 className="text-4xl font-extrabold text-black">À propos</h1>                
            </div>
        <div className="min-h-screen bg-white text-black px-6 py-10 max-w-5xl mx-auto">
            <AboutMe />
            <Skills />
        </div>
        </div>
    );
}
