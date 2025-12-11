"use client";

import { FaTwitter, FaInstagram, FaLinkedin, FaWhatsapp, FaTiktok } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-6 mt-20">
            <div>
                <div className="max-w-7xl mx-auto text-center">
                    <p className="text-sm">
                        © {new Date().getFullYear()} 𝔭𝔬𝔯𝔱𝔣𝔬𝔩𝔦𝔬_𝔒𝔲𝔰𝔇𝔦𝔢𝔫𝔤 – Tous droits réservés
                    </p>
                </div>
                <div>
                    <hr className="my-4 border-gray-700" />
                </div>

                {/* icone */}
                <div className="pt-6">
                    <div className="flex items-center gap-6 text-white-800 justify-center">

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
        </footer>
    );
}
