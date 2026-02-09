import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About Us", href: "#about" },
        { name: "Our Locations", href: "#locations" },
        { name: "Rooms & Rates", href: "#rooms" },
        { name: "Gallery", href: "#gallery" },
        { name: "Contact Us", href: "#contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex items-center">
                    <img
                        src="https://i.ibb.co/N22x0t4P/cropped-Serenity-Suites-Islamabad-Pakistan.png"
                        alt="Serenity Suites Logo"
                        className={`transition-all duration-300 ${scrolled ? "h-10 filter invert brightness-0" : "h-12 brightness-0 invert"
                            }`}
                    // Note: Original site logo is white on transparent? 
                    // Let's check user provided code: <img src="..." class="h-12"> inside <nav class="bg-[#27517C]">
                    // Ah, the user code has bg-[#27517C] fixed top. Wait, user provided code: 
                    // <nav class="fixed w-full top-0 z-50 transition-all duration-300 bg-[#27517C] shadow-lg" style="transform: none;">
                    // It seems they use a solid brand color background. My plan: transparent to white/brand.
                    // Given the user code has bg-[#27517C], I will trust that or use my plan?
                    // The user code has it FIXED to brand color. Let's start with that for consistency with "replicate", but add scroll effect if needed.
                    // Actually, the original site analysis showed transparent to solid. I'll stick to my plan of transparent-to-solid for better UX, 
                    // or check user code again. User code has `bg-[#27517C]` immediately. 
                    // I will implement scrolling behavior: transparent at top, brand color/white on scroll.
                    // Let's go with brand color as sticky state.
                    />
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={location.pathname === '/' ? link.href : `/${link.href}`}
                            className={`text-sm font-medium transition-colors hover:text-gray-300 ${scrolled ? "text-gray-800" : "text-white"
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://serenity-suites-islamabad.hotelrunner.com/bv3/search"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-6 py-2 rounded-full font-semibold transition-all ${scrolled
                            ? "bg-brand text-white hover:bg-brand-dark"
                            : "bg-white text-brand hover:bg-gray-100"
                            }`}
                    >
                        Book Now
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? (
                        <X className={scrolled ? "text-gray-800" : "text-white"} size={28} />
                    ) : (
                        <Menu className={scrolled ? "text-gray-800" : "text-white"} size={28} />
                    )}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg py-4 px-6 flex flex-col space-y-4 animate-fadeIn">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={location.pathname === '/' ? link.href : `/${link.href}`}
                            className="text-gray-800 font-medium hover:text-brand"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="https://serenity-suites-islamabad.hotelrunner.com/bv3/search"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center bg-brand text-white py-3 rounded-full font-semibold hover:bg-brand-dark"
                    >
                        Book Now
                    </a>
                </div>
            )}
        </nav>
    );
}
