"use client";

import { FaTwitter, FaInstagram, FaLinkedin, FaWhatsapp, FaTiktok } from "react-icons/fa";

export default function ContactInfo() {
    return (
        <div className="space-y-6">

            {/* Email */}
            <div>
                <p className="text-gray-600 mt-1">Email</p>
                <p className="text-lg font-bold text-black">od7153406@gmail.com</p>
            </div>

            {/* Téléphone */}
            <div>
                <p className="text-gray-600 mt-1">Téléphone</p>
                <p className="text-lg font-bold text-black">+221 77 866 70 02</p>
            </div>

            {/* Localisation */}
            <div>
                <p className="text-gray-600 mt-1">Localisation</p>
                <p className="text-lg font-bold text-black">Dakar, SN</p>
            </div>

            {/* Réseaux sociaux */}
            <div className="pt-6">
                <h3 className="text-xl font-bold text-black mb-4">
                    Suivez moi sur les réseaux sociaux
                </h3>

                <div className="flex items-center gap-6 text-gray-800">

                    <div className="flex items-center gap-2 hover:text-blue-600 cursor-pointer">
                        <FaTwitter size={20} />
                    </div>

                    <div className="flex items-center gap-2 hover:text-pink-600 cursor-pointer">
                        <FaInstagram size={20} />
                    </div>

                    <div className="flex items-center gap-2 hover:text-blue-800 cursor-pointer">
                        <FaLinkedin size={20} />
                    </div>

                    <div className="flex items-center gap-2 hover:text-green-600 cursor-pointer">
                        <FaWhatsapp size={20} />
                    </div>

                    <div className="flex items-center gap-2 hover:text-black cursor-pointer">
                        <FaTiktok size={20} />
                    </div>

                </div>
            </div>


        </div>
    );
}
