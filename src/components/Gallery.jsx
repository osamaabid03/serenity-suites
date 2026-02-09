export default function Gallery() {
    const images = [
        "https://i.ibb.co/2TTtK6F/3bf7dab2-3303-4241-837d-397d3681af85.jpg",
        "https://i.ibb.co/PGbrnKPb/Whats-App-Image-2025-10-17-at-00-58-41-1.jpg",
        "https://i.ibb.co/hR87MbL4/Whats-App-Image-2025-10-17-at-00-58-40-2.jpg",
        "https://i.ibb.co/5hFznZsK/Whats-App-Image-2025-10-17-at-00-58-40.jpg",
        "https://i.ibb.co/V0sDsHhg/Whats-App-Image-2025-10-17-at-00-58-39.jpg",
        "https://i.ibb.co/xKhvZfCf/Whats-App-Image-2025-10-17-at-01-33-20-1.jpg",
        "https://i.ibb.co/d4JRJCZQ/Whats-App-Image-2025-10-17-at-01-38-43-1.jpg",
        "https://i.ibb.co/LXL5vw60/Serenity-Suites-Luxury-Apartment-2.webp"
    ];

    return (
        <section id="gallery" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand mb-4">
                        Our Gallery
                    </h2>
                    <div className="w-24 h-1 bg-brand mx-auto" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="relative overflow-hidden rounded-lg cursor-pointer group h-64 shadow-md"
                        >
                            <img
                                src={src}
                                alt={`Gallery ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white text-lg font-bold">View</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
