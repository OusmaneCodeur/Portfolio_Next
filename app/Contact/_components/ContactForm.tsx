"use client";

import { useState } from "react";

export default function ContactForm() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Message sent!");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border border-gray-300 p-8 rounded-2xl space-y-5 shadow-sm"
        >
            {/* Nom */}
            <div>
                <label className="text-black font-semibold">Nom</label>
                <input
                    type="text"
                    placeholder="nom@exemple.com"
                    className="w-full mt-2 p-3 bg-gray-100 border border-gray-300 rounded-md text-black outline-none"
                />
            </div>

            {/* Téléphone */}
            <div>
                <label className="text-black font-semibold">
                    Numéro de téléphone
                </label>
                <input
                    type="text"
                    placeholder="+221 77 123 45 67"
                    className="w-full mt-2 p-3 bg-gray-100 border border-gray-300 rounded-md text-black outline-none"
                />
            </div>

            {/* Message */}
            <div>
                <label className="text-black font-semibold">
                    Parlez-moi de votre projet
                </label>
                <textarea
                    placeholder="Bonjour, j'aimerais parler de..."
                    rows={5}
                    className="w-full mt-2 p-3 bg-gray-100 border border-gray-300 rounded-md text-black outline-none"
                ></textarea>
            </div>

            {/* Bouton */}
            <button
                type="submit"
                className="w-full bg-black text-white p-3 rounded-md font-semibold hover:bg-gray-800 transition"
            >
                Envoyé
            </button>
        </form>
    );
}
