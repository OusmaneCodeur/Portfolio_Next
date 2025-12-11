"use client";

import { FaLinkedin, FaWhatsapp, FaGithub } from "react-icons/fa";


export default function IndexPage() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Section nom */}
            <div className="space-y-6">
                <div className="space-y-2">
                    <h2 className="text-primary text-xl font-code">&lt;Bonjour&gt;</h2>

                    <h1 className="text-4xl md:text-5xl font-bold">
                        Je suis <span className="text-primary">Ous DIENG</span>
                    </h1>

                    <h3 className="text-2xl md:text-3xl font-medium">
                        Je suis un <span className="text-primary">&#123;Développeur Fullstack&#125;</span>
                    </h3>
                </div>

                <p className="text-muted-foreground max-w-lg">
                    Développeur web passionné, spécialisé dans la conception d’applications modernes et interactives.
                    Je m’efforce de créer des expériences utilisateur intuitives et performantes, en combinant un code propre,
                    des pratiques efficaces et des solutions innovantes adaptées aux besoins actuels du numérique.
                </p>

                {/* icone */}
                <div className="pt-6">
                    <div className="flex items-center gap-6 text-white-800 ">
                        <div className="flex items-center gap-2 hover:text-green-600 cursor-pointer">
                            <a href="#"><FaWhatsapp size={20} /></a>
                        </div>

                        <div className="flex items-center gap-2 hover:text-blue-800 cursor-pointer">
                            <a href="https://www.linkedin.com/in/ousmane-dieng-2a43a5357/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"><FaLinkedin size={20} /></a>
                        </div>

                        <div className="flex items-center gap-2 hover:text-black-600 cursor-pointer">
                            <a href="https://github.com/OusmaneCodeur"><FaGithub size={20} /></a>
                        </div>
                    </div>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-4">
                    <button
                        className="inline-flex items-center gap-2 border rounded-full px-4 py-2 bg-background shadow hover:bg-accent hover:text-accent-foreground text-white transition cursor-pointer"
                    >
                        Voir CV
                    </button>
                </div>
            </div>

            {/* Le bloc de code */}
            <div className="bg-card rounded-lg p-4 shadow-lg dark:shadow-primary/10 overflow-hidde bg-white ">
                <div className="flex items-center gap-2 mb-2">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <div className="ml-2 bg-orange-100 rounded px-2 py-0.5 text-xs opacity-70">
                        <span className="text-yellow-400">𝔰𝔱𝔞𝔯𝔱</span>
                        <span className="text-neutral-500">.</span>
                        <span className="text-violet-500">𝔧𝔰</span>
                    </div>
                </div>

                <div className="code-editor text-xs md:text-sm overflow-x-auto p-2 rounded bg-muted/40 ">
                    <pre className="language-javascript bg-black-transparent">
                        <code >
                            {`
1   // 𝔒𝔲𝔰-𝔇𝔦𝔢𝔫𝔤-𝔭𝔬𝔯𝔱𝔣𝔬𝔩𝔦𝔬/𝔰𝔱𝔞𝔯𝔱.𝔧𝔰
2   const tECH🧡= {
3   Frontend: ['HTML', 'CSS', 'JavaScript', 'Tailwind/Bootstrap', 'React/TypeScript/NextJs'],
4   Backend: ['Node.js', 'MongoDB', 'mySQL'],
5   CMS: ['WordPress'],
6   Design: ['Photoshop', 'Illustrator', 'Figma', 'Canva'],
7   };
8
9   console.log("𝔬𝔲𝔰_𝔡𝔦𝔢𝔫𝔤:", tECH🧡);
10  `}

                        </code>
                    </pre>
                </div>
            </div>
        </div>
    );
}
