import { useParams, Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import { locationsData } from '../data/locationsData';

export default function LocationView() {
    const { id } = useParams();
    const location = locationsData[id];

    if (!location) {
        return (
            <div className="min-h-screen bg-white flex flex-col">
                <Navbar />
                <div className="flex-grow flex items-center justify-center p-4">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-brand mb-4">Location Not Found</h1>
                        <p className="text-gray-600 mb-8">The location you are looking for does not exist.</p>
                        <Link to="/" className="inline-block bg-brand text-white px-6 py-3 rounded-full font-medium hover:bg-brand-dark transition-colors">
                            Back to Home
                        </Link>
                    </div>
                </div>
                <Footer />
                <FloatingButtons />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center text-white text-center">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url("${location.heroImage}")` }}
                ></div>
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 p-8">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{location.title}</h1>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-[#27517C] mb-4">About This Location</h2>
                            <div className="w-20 h-1 bg-[#27517C] mb-6"></div>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                {location.description}
                            </p>
                        </div>
                        <div className="rounded-lg overflow-hidden shadow-2xl h-[400px]">
                            <img src={location.aboutImage} alt={`${location.title} interior`} className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Accommodations Section */}
            <section id="rooms" className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#27517C] mb-4">Our Accommodations</h2>
                        <div className="w-24 h-1 bg-[#27517C] mx-auto"></div>
                    </div>

                    <div className="space-y-16">
                        {location.rooms.map((category, index) => (
                            <div key={index}>
                                <h3 className="text-3xl font-bold text-center text-[#27517C] mb-8">{category.category}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                                    {category.items.map((item, itemIndex) => (
                                        <div key={itemIndex} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col">
                                            <div className="relative h-64 w-full overflow-hidden">
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            </div>
                                            <div className="p-6 flex flex-col flex-grow items-center text-center">
                                                <h4 className="text-2xl font-bold text-[#27517C] mb-4 flex-grow">{item.title}</h4>
                                                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2 w-full mt-auto bg-[#27517C] text-white hover:bg-[#1e3d5f] transition-colors">Book Now</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#27517C] mb-4">Location Gallery</h2>
                        <div className="w-24 h-1 bg-[#27517C] mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {location.gallery.map((src, index) => (
                            <div key={index} className="relative overflow-hidden rounded-lg cursor-pointer group h-64 shadow-md">
                                <img src={src} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="text-white text-lg font-bold">View</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="text-center py-12">
                <Link to="/" className="inline-flex items-center justify-center font-medium h-11 rounded-md bg-[#27517C] text-white hover:bg-[#1e3d5f] transition-all duration-300 hover:scale-105 text-lg px-8 py-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-5 w-5">
                        <path d="m12 19-7-7 7-7"></path>
                        <path d="M19 12H5"></path>
                    </svg>
                    Back to Home
                </Link>
            </div>

            <Footer />
            <FloatingButtons />
        </div>
    );
}
