import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your enquiry! We will get back to you shortly.");
    };

    return (
        <section id="contact" className="py-20 bg-gray-100">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand mb-4">
                        Contact & Booking
                    </h2>
                    <div className="w-24 h-1 bg-brand mx-auto" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div>
                        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 border p-2 focus:border-brand focus:ring-brand"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 border p-2 focus:border-brand focus:ring-brand"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 border p-2 focus:border-brand focus:ring-brand"
                                />
                            </div>
                            <div>
                                <label htmlFor="roomType" className="block text-sm font-medium text-gray-700">Room Type</label>
                                <select
                                    id="roomType"
                                    name="roomType"
                                    required
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 border p-2 focus:border-brand focus:ring-brand"
                                >
                                    <option value="">Select a room type</option>
                                    <option value="One Bedroom Deluxe Apartment">One Bedroom Deluxe Apartment</option>
                                    <option value="One bedroom executive">One bedroom executive</option>
                                    <option value="Deluxe Two Bedroom Suite">Deluxe Two Bedroom Suite</option>
                                    <option value="Executive Two bedroom Suite">Executive Two bedroom Suite</option>
                                    <option value="Premium two bedroom suite">Premium two bedroom suite</option>
                                    <option value="Executive Three bedroom penthouse">Executive Three bedroom penthouse</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 border p-2 focus:border-brand focus:ring-brand"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-brand text-white font-bold py-3 px-4 rounded-md hover:bg-brand-dark transition-all hover:scale-105"
                            >
                                Enquire Now
                            </button>
                        </form>
                    </div>

                    {/* Contact Details */}
                    <div className="flex flex-col justify-center space-y-8">
                        <div className="flex items-center gap-4">
                            <Phone className="w-8 h-8 text-brand" />
                            <div>
                                <h3 className="font-semibold text-xl text-gray-800">Phone</h3>
                                <a href="tel:+923335800268" className="text-gray-600 text-lg hover:text-brand">
                                    +92 333-580-0268
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <Mail className="w-8 h-8 text-brand" />
                            <div>
                                <h3 className="font-semibold text-xl text-gray-800">Email</h3>
                                <a href="mailto:bookings@serenitysuites.com.pk" className="text-gray-600 text-lg hover:text-brand">
                                    bookings@serenitysuites.com.pk
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <MapPin className="w-8 h-8 text-brand" />
                            <div>
                                <h3 className="font-semibold text-xl text-gray-800">Locations</h3>
                                <p className="text-gray-600 text-lg">Islamabad, Pakistan</p>
                            </div>
                        </div>

                        {/* Map Embed */}
                        <div className="rounded-lg overflow-hidden shadow-lg h-64 mt-8">
                            <iframe
                                title="Islamabad Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106260.67503723707!2d72.95662757270277!3d33.69381177659556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6059515c3bdb02b6!2sIslamabad%2C%20Islamabad%20Capital%20Territory!5e0!3m2!1sen!2s!4v1709400000000"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
