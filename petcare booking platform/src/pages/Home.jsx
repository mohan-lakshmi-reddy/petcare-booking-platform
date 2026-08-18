import { Link } from "react-router-dom";

const Home = () => (
  <section className="max-w-4xl mx-auto px-5 py-24 text-center">
    <h1 className="font-display text-4xl md:text-5xl text-teal-900 mb-5">
      Care for your pet, booked in one sitting.
    </h1>
    <p className="text-ink-900/60 mb-8">
      Feeding, walking, and boarding — this is a frontend-only demo, no backend attached.
    </p>
    <Link to="/services" className="inline-flex bg-coral-500 text-white font-semibold px-6 py-3 rounded-full">
      Browse services
    </Link>
  </section>
);

export default Home;
