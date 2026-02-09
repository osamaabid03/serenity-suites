import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Locations() {
    const locations = [
        {
            id: 1,
            title: "Serenity Corner F-11",
            address: "NPF F-11, Islamabad",
            image: "https://i.ibb.co/1YYJqp4n/photo-serenity-corner-islamabad-18.jpg",
            mapLink: "https://maps.app.goo.gl/qWosHhM2c3CZupwp9",
            pageLink: "/location/serenity-corner-f11"
        },
        {
            id: 2,
            title: "Serenity Suites By SkyPark One",
            address: "Gulberg Greens Block B, Islamabad",
            image: "https://i.ibb.co/Lz9V9RVw/575586422.jpg",
            mapLink: "https://maps.app.goo.gl/TC48Nzvj3vt4CcsQ8",
            pageLink: "/location/skypark-one"
        },
        {
            id: 3,
            title: "One Constitution Avenue",
            address: "One Constitution Avenue, Islamabad",
            image: "https://i.ibb.co/BV0vnj85/494020067.jpg",
            mapLink: "https://www.google.com/maps/place/One+Constitution+Avenue/@33.7134862,73.1079677,17z",
            pageLink: "/location/one-constitution-avenue"
        }
    ];

    return (
        <section id="locations" className="py-20 bg-gray-100">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand mb-4">
                        Our Locations
                    </h2>
                    <div className="w-24 h-1 bg-brand mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {locations.map((location) => (
                        <div
                            key={location.id}
                            className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col"
                        >
                            <div className="relative overflow-hidden h-72">
                                <img
                                    src={location.image}
                                    alt={location.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold text-brand mb-2 flex-grow">
                                    {location.title}
                                </h3>
                                <div className="flex items-start gap-3 text-gray-700 mb-4">
                                    <MapPin className="w-5 h-5 text-brand flex-shrink-0 mt-1" />
                                    <span>{location.address}</span>
                                </div>
                                <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    <Link
                                        to={location.pageLink}
                                        className="flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 w-full bg-brand text-white hover:bg-brand-dark transition-colors"
                                    >
                                        Explore
                                    </Link>
                                    <a
                                        href={location.mapLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 w-full border border-brand text-brand hover:bg-brand hover:text-white transition-colors"
                                    >
                                        View on Map
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
