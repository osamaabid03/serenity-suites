import Navbar from "./Navbar";
import Hero from "./Hero";
import Locations from "./Locations";
import Rooms from "./Rooms";
import Facilities from "./Facilities";
import Gallery from "./Gallery";
import Contact from "./Contact";
import Footer from "./Footer";
import FloatingButtons from "./FloatingButtons";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-brand mb-6">About Serenity Suites</h2>
              <div className="w-24 h-1 bg-brand mb-6" />
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Every detail at Serenity Suites Pakistan is crafted for luxury living. Whether you're looking for a
                stylish boutique apartment or a sky-high penthouse with panoramic views, we offer spaces that feel like
                home — only better.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                With over 18 years of experience, our commitment to excellence ensures every guest can relax, indulge,
                and make memories that last.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://i.ibb.co/0y5ZSKmB/d37958ac-7653-40d0-98c2-6d09662bb21c.jpg"
                alt="Luxury Apartment Interior"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </section>
        <Locations />
        <Rooms />
        <Facilities />
        <Gallery />
        <section id="testimonials" className="py-20 bg-gray-100">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-brand mb-4">What Our Guests Say</h2>
            <div className="w-24 h-1 bg-brand mx-auto mb-12" />
            <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg relative">
              <div className="flex justify-center mb-4 text-gold text-2xl">
                {"★★★★★"}
              </div>
              <p className="text-lg md:text-xl text-gray-700 italic mb-6">
                "Absolutely stunning apartments and top-notch service. Felt like a home away from home. Highly recommended!"
              </p>
              <h3 className="font-bold text-lg text-brand">- Ahmed Khan</h3>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
