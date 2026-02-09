import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://i.ibb.co/LXL5vw60/Serenity-Suites-Luxury-Apartment-2.webp"
                    alt="Luxury Apartment Interior"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Hero Content */}
            <div className="relative z-10 container mx-auto px-4 text-center text-white">
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 animate-fadeInUp">
                    Welcome to Serenity Suites
                </h1>
                <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto opacity-90 animate-fadeInUp delay-200">
                    Experience modern comfort with breathtaking design in the heart of Islamabad.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fadeInUp delay-400">
                    <a
                        href="https://serenity-suites-islamabad.hotelrunner.com/bv3/search"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 bg-white text-brand font-bold rounded-full hover:bg-gray-100 w-full sm:w-auto transition-transform hover:scale-105"
                    >
                        Book Now
                    </a>
                    <a
                        href="#rooms"
                        className="px-8 py-3 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-brand w-full sm:w-auto flex items-center justify-center gap-2 transition-transform hover:scale-105"
                    >
                        View Rooms <ArrowRight size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
}
