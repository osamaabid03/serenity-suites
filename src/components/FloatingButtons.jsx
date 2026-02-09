import { Phone, MessageCircle } from "lucide-react";

export default function FloatingButtons() {
    return (
        <>
            <a
                href="https://wa.me/923001234567" // Placeholder number
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-whatsapp flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition-transform animate-bounce"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle className="w-8 h-8 text-white" />
            </a>

            <a
                href="tel:+923001234567"
                className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-brand flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition-transform"
                aria-label="Call Us"
            >
                <Phone className="w-7 h-7 text-white" />
            </a>
        </>
    );
}
