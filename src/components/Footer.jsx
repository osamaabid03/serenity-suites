import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function Footer() {
    const location = useLocation();
    return (
        <footer className="bg-brand text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-center md:text-left">
                    {/* Brand */}
                    <div className="md:col-span-1 flex flex-col items-center md:items-start">
                        <img
                            src="https://i.ibb.co/N22x0t4P/cropped-Serenity-Suites-Islamabad-Pakistan.png"
                            alt="Serenity Suites Logo"
                            className="h-16 w-auto mb-4 brightness-0 invert"
                        />
                        <p className="text-white/80 max-w-xs">
                            Luxury apartments where comfort meets elegance in the heart of Pakistan.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                        <div className="space-y-2 flex flex-col items-center md:items-start">
                            {["Home", "About", "Rooms", "Offers", "Gallery", "Contact"].map((item) => (
                                <a
                                    key={item}
                                    href={location.pathname === '/' ? `#${item.toLowerCase()}` : `/#${item.toLowerCase()}`}
                                    className="text-white/80 hover:text-white transition-colors"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
                        <div className="space-y-2 text-white/80 flex flex-col items-center md:items-start">
                            <p className="flex items-center gap-2">
                                <Phone size={16} /> +92 333-580-0268
                            </p>
                            <p className="flex items-center gap-2">
                                <Mail size={16} /> bookings@serenitysuites.com.pk
                            </p>
                            <p className="flex items-center gap-2">
                                <MapPin size={16} /> Islamabad, Pakistan
                            </p>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                        <div className="flex gap-4 justify-center md:justify-start">
                            <a
                                href="#"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                            >
                                <Twitter size={20} /> {/* Using Twitter icon for generic social, or specific tiktok one if available */}
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/20 pt-8 text-center">
                    <p className="text-white/80 mb-2">
                        © {new Date().getFullYear()} Serenity Suites Pakistan. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
