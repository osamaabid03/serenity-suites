import { Wifi, Wind, Speaker, Lamp, Car, RotateCcw } from "lucide-react";
// Note: Lucide icons might not match exactly 1:1 with FontAwesome/custom, picking closest.
// Source used: Wifi, AirCon (Wind), Kitchen (Utensils - not in standard lucide? ChefHat?), Balcony (Sun?), Parking (Car), WashingMachine.
// Let's use generic robust set.

export default function Facilities() {
    const facilities = [
        { name: "High-Speed WiFi", icon: <Wifi className="w-8 h-8 text-white" /> },
        { name: "Air Conditioning", icon: <Wind className="w-8 h-8 text-white" /> }, // Wind for AC
        { name: "Fully Equipped Kitchen", icon: <div className="w-8 h-8 text-white font-bold flex items-center justify-center border-2 border-white rounded">K</div> }, // Custom or ChefHat
        { name: "Private Balcony", icon: <div className="w-8 h-8 text-white font-bold flex items-center justify-center border-2 border-white rounded">B</div> },
        { name: "Free Parking", icon: <Car className="w-8 h-8 text-white" /> },
        { name: "Washing Machine", icon: <RotateCcw className="w-8 h-8 text-white" /> }, // RotateCcw often used for cycle/wash
    ];

    return (
        <section className="py-20 bg-gray-200">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand mb-4">
                        Our Facilities
                    </h2>
                    <div className="w-24 h-1 bg-brand mx-auto" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
                    {facilities.map((facility, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center gap-4 p-4 bg-white rounded-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
                        >
                            <div className="flex-shrink-0 w-16 h-16 bg-brand rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                {facility.icon}
                            </div>
                            <span className="text-md font-semibold text-gray-800">
                                {facility.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
