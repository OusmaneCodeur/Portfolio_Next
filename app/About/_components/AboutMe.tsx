"use client";

import Image from "next/image";
import profilePic from "../../../public/images/profile.jpg";
import { FaLaptopCode, FaServer, FaPuzzlePiece} from "react-icons/fa";


export default function AboutMe() {
    return (
        <div>
            <div className="mb-10 flex flex-col md:flex-row items-start gap-8 text-black bg-white p-6 rounded-lg shadow">
                {/* Image */}
                <div className="md:w-1/2 h-full">
                    <Image
                        src={profilePic}
                        alt="Ous Dieng"
                        className="w-full h-full object-cover rounded-none"
                    />
                </div>

                {/* Infos */}
                <div className="md:w-1/2">

                    <p className="mb-6">
                        Je suis une personne très motivée et polyvalente, toujours prête à relever de nouveaux défis.
                        Animé par une passion pour l’apprentissage, je m’engage à fournir des résultats exceptionnels.
                        Avec une attitude positive et un esprit de développement, je suis désireux(se) d’apporter des contributions significatives et de réussir de manière remarquable.
                    </p>

                    <div className="mb-6">
                        <h3 className="text-xl font-bold mb-2">Compétences & Expertise</h3>

                        <div className="flex flex-wrap gap-3">
                            <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit gap-1 text-primary border-primary glass-card">
                                <FaLaptopCode className="mr-1" /> Développement Front End
                            </span>

                            <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit gap-1 text-primary border-primary glass-card">
                                <FaServer className="mr-1" /> Développement Back End
                            </span>

                            <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit gap-1 text-primary border-primary glass-card">
                                <FaPuzzlePiece className="mr-1" /> Résolution de Problèmes
                            </span>

                        </div>
                    </div>

                    <h3 className="text-xl font-bold mb-2">Informations Personnelles</h3>
                    <ul className="space-y-1 text-gray-800">
                        <li><strong>Nom :</strong> Ousmane DIENG</li>
                        <li><strong>Contact :</strong> 77 866 70 02</li>
                        <li><strong>Email :</strong> od7153406@gmail.com</li>
                        <li><strong>Localisation :</strong> Dakar, SN</li>
                        <li><strong>Disponibilité :</strong> Disponible pour travailler</li>
                    </ul>
                </div>
            </div>
        </div>

    );
}


