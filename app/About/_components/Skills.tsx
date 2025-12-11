"use client";

import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGit, FaGithub, FaWordpress  } from "react-icons/fa";
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiRedux, SiBootstrap, SiFigma, SiCanva, SiAdobephotoshop, SiAdobeillustrator } from "react-icons/si";
import { FaServer, FaDatabase, FaBullseye, FaCode, FaWrench, FaPalette } from "react-icons/fa6";
import { MdDashboardCustomize } from "react-icons/md";


const skills = [
    {
        category: "Frontend",
        icon: <FaCode className="text-xl text-blue-500" />,
        items: [
            { name: "HTML5", icon: <FaHtml5 className="text-xl text-orange-500" /> },
            { name: "CSS3", icon: <FaCss3Alt className="text-xl text-blue-500" /> },
            { name: "JavaScript", icon: <FaJs className="text-xl text-yellow-500" /> },
            { name: "TypeScript", icon: <SiTypescript className="text-xl text-blue-600" /> },
            { name: "React.js", icon: <FaReact className="text-xl text-blue-400" /> },
            { name: "Next.js", icon: <SiNextdotjs className="text-xl text-black" /> },
            { name: "Tailwind CSS", icon: <SiTailwindcss className="text-xl text-sky-500" /> },
            { name: "Bootstrap", icon: <SiBootstrap className="text-xl text-purple-500" /> },
            { name: "Redux", icon: <SiRedux className="text-xl text-purple-500" /> },
        ],
    },
    {
        category: "Backend",
        icon: <FaServer className="text-xl text-green-500" />,
        items: [
            { name: "Node.js", icon: <FaNodeJs className="text-xl text-green-500" /> },
            { name: "MongoDB", icon: <FaDatabase className="text-xl text-green-600" /> },
            { name: "SQL", icon: <FaDatabase className="text-xl text-blue-600" /> },
        ],
    },
    {
        category: "CMS",
        icon: <MdDashboardCustomize className="text-xl text-gray-700" />,
        items: [
            { name: "WordPress", icon: <FaWordpress className="text-xl text-blue-500" /> }
        ],
    },
    {
        category: "Outils de Design",
        icon: <FaPalette className="text-xl text-pink-500" />, items: [
            { name: "Photoshop", icon: <SiAdobephotoshop className="text-xl text-blue-500" /> },
            { name: "Illustrator", icon: <SiAdobeillustrator className="text-xl text-yellow-500" /> },
            { name: "Figma", icon: <SiFigma className="text-xl text-purple-500" /> },
            { name: "Canva", icon: <SiCanva className="text-xl text-green-500" /> },
        ],
    },

    {
        category: "Outils & DevOps",
        icon: <FaWrench className="text-xl text-gray-700" />,
        items: [
            { name: "Git", icon: <FaGit className="text-xl text-orange-600" /> },
            { name: "GitHub", icon: <FaGithub className="text-xl text-black" /> },
            { name: "npm", icon: <FaBullseye className="text-xl text-red-500" /> },
        ],
    },
];

export default function Skills() {
    return (
        <div>
            <h2 className="text-3xl font-bold mb-4 text-center">Mon Arsenal Technique</h2>
            <p className="mb-6 text-center">
                Spécialisé dans le développement web avec une expertise dans les technologies modernes front-end, back-end et design.
            </p>

            <div className="space-y-12">
                {skills.map((section) => (
                    <div key={section.category} className="space-y-4">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                                {section.icon}
                            </div>
                            <h4 className="text-2xl font-semibold">{section.category}</h4>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                            {section.items.map((skill) => (
                                <div
                                    key={skill.name}
                                    className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm h-full glass-card hover:border-primary/50 transition-all duration-300"
                                >
                                    <div className="p-4 flex flex-col items-center text-center">
                                        <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mb-3">
                                            {skill.icon}
                                        </div>
                                        <h5 className="font-medium">{skill.name}</h5>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
