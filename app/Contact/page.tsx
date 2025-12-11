"use client";

import ContactInfo from "./_components/ContactInfo";
import ContactForm from "./_components/ContactForm";

export default function ContactPage() {
    return (
        <div className="px-6 py-14 max-w-5xl mx-auto space-y-16">

            {/* Titre */}
            <div className="text-center space-y-3">
                <h1 className="text-4xl font-extrabold text-black">Contact</h1>
                <h2 className="text-xl text-gray-700 font-medium">Parlons-en</h2>
                <p className="text-gray-600">
                    Si vous voulez en savoir plus sur moi.
                </p>
            </div>

            {/* Deux colonnes */}
            <div className="grid md:grid-cols-2 gap-10">
                <ContactInfo />
                <ContactForm />
            </div>
        </div>
    );
}
