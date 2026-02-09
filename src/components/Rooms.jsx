import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const RoomCard = ({ room }) => {
    const [currentImage, setCurrentImage] = useState(0);

    const nextImage = () => {
        setCurrentImage((prev) => (prev + 1) % room.images.length);
    };

    const prevImage = () => {
        setCurrentImage((prev) => (prev - 1 + room.images.length) % room.images.length);
    };

    return (
        <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col">
            <div className="relative h-64 w-full overflow-hidden group">
                <div className="relative w-full h-full">
                    {room.images.map((img, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-500 ${index === currentImage ? "opacity-100" : "opacity-0"
                                }`}
                        >
                            <img
                                src={img}
                                alt={`${room.title} view ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>

                {/* Navigation Buttons */}
                <button
                    onClick={(e) => { e.preventDefault(); prevImage(); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/50"
                >
                    <ChevronLeft size={20} />
                </button>
                <button
                    onClick={(e) => { e.preventDefault(); nextImage(); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/50"
                >
                    <ChevronRight size={20} />
                </button>
            </div>

            <div className="p-6 flex flex-col flex-grow items-center text-center">
                <h3 className="text-2xl font-bold text-brand mb-4 flex-grow">
                    {room.title}
                </h3>
                <button className="bg-brand text-white font-medium py-2 px-4 rounded-md w-full hover:bg-brand-dark transition-colors mt-auto">
                    Book Now
                </button>
            </div>
        </div>
    );
};

export default function Rooms() {
    const rooms = [
        {
            id: 1,
            title: "One Bedroom Deluxe Apartment",
            images: [
                "https://i.ibb.co/PGbrnKPb/Whats-App-Image-2025-10-17-at-00-58-41-1.jpg",
                "https://i.ibb.co/hR87MbL4/Whats-App-Image-2025-10-17-at-00-58-40-2.jpg",
                "https://i.ibb.co/5hFznZsK/Whats-App-Image-2025-10-17-at-00-58-40.jpg",
                "https://i.ibb.co/V0sDsHhg/Whats-App-Image-2025-10-17-at-00-58-39.jpg"
            ]
        },
        {
            id: 2,
            title: "One Bedroom Executive",
            images: [
                "https://i.ibb.co/xKhvZfCf/Whats-App-Image-2025-10-17-at-01-33-20-1.jpg",
                "https://i.ibb.co/DPsf163s/Whats-App-Image-2025-10-17-at-01-33-19-1.jpg",
                "https://i.ibb.co/d3wd17w/Whats-App-Image-2025-10-17-at-01-33-19.jpg"
            ]
        },
        {
            id: 3,
            title: "Deluxe Two Bedroom Suite",
            images: [
                "https://i.ibb.co/d4JRJCZQ/Whats-App-Image-2025-10-17-at-01-38-43-1.jpg",
                "https://i.ibb.co/84mTrFW9/Whats-App-Image-2025-10-17-at-01-38-42.jpg",
                "https://i.ibb.co/dJ1pWwS0/Whats-App-Image-2025-10-17-at-01-38-44-1.jpg",
                "https://i.ibb.co/XkrFD6Xp/Whats-App-Image-2025-10-17-at-01-38-44.jpg"
            ]
        },
        {
            id: 4,
            title: "Executive Two Bedroom Suite",
            images: [
                "https://i.ibb.co/9HQYB6gQ/Whats-App-Image-2025-10-21-at-00-45-14-1.jpg",
                "https://i.ibb.co/bjWD46yN/Whats-App-Image-2025-10-21-at-00-45-14-2.jpg",
                "https://i.ibb.co/2YPnjDpc/Whats-App-Image-2025-10-21-at-00-45-15-1.jpg",
                "https://i.ibb.co/hx03sYS7/image.png",
                "https://i.ibb.co/MxCbPGvf/image.png"
            ]
        },
        {
            id: 5,
            title: "Premium Two Bedroom Suite",
            images: [
                "https://i.ibb.co/dJ1pWwS0/Whats-App-Image-2025-10-17-at-01-38-44-1.jpg"
            ]
        },
        {
            id: 6,
            title: "Executive Three Bedroom Penthouse",
            images: [
                "https://i.ibb.co/4RKW9n7M/Whats-App-Image-2025-10-21-at-00-49-52-2.jpg",
                "https://i.ibb.co/CpSCJBRC/Whats-App-Image-2025-10-21-at-00-49-52-3.jpg",
                "https://i.ibb.co/2mnpQ44/Whats-App-Image-2025-10-21-at-00-49-52-4.jpg",
                "https://i.ibb.co/8gtNC9DC/image.png"
            ]
        }
    ];

    return (
        <section id="rooms" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand mb-4">
                        Our Accommodations
                    </h2>
                    <div className="w-24 h-1 bg-brand mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rooms.map((room) => (
                        <RoomCard key={room.id} room={room} />
                    ))}
                </div>
            </div>
        </section>
    );
}
