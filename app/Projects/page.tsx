"use client";

import React from "react";
import ProjectCard from "./_components/ProjectCard";
import { projects } from "./_components/projectsData";

const ProjectsPage = () => {
    return (
        <div className="min-h-screen py-20 px-6 text-black">
            <h1 className="text-4xl font-bold text-center mb-12">
                Mes Projets
            </h1>

            {/* Grille des projets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </div>
    );
};

export default ProjectsPage;
