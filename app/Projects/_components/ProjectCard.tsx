"use client";

import React from "react";

interface Project {
    title: string;
    description: string;
    image: string;
    tech: string[];
    demo: string;
    github: string;
}

const ProjectCard = ({ project }: { project: Project }) => {
    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl hover:scale-105 transition-transform duration-300">
            {/* Image */}
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-md"
            />

            {/* Titre */}
            <h3 className="text-xl font-bold text-black mt-3">{project.title}</h3>

            {/* Description */}
            <p className="text-black-300 text-sm mt-2">{project.description}</p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((tech, index) => (
                    <span
                        key={index}
                        className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded-full"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            {/* Boutons */}
            <div className="flex gap-4 mt-5 ">
                <a
                    href={project.demo}
                    className="px-4 py-2 bg-green-500 hover:bg-green-600 text-sm text-white rounded-md"
                >
                    Démo
                </a>

                <a
                    href={project.github}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-sm text-white rounded-md"
                >
                    GitHub
                </a>
            </div>
        </div>
    );
};

export default ProjectCard;
