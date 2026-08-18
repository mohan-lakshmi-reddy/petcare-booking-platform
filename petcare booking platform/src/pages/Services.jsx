import { useState } from "react";
import { useAppData } from "../context/AppDataContext";
import ServiceCard from "../components/ServiceCard";

const CATEGORIES = ["All", "Feeding", "Walking", "Boarding"];

const Services = () => {
  const { services } = useAppData(); // no fetch — this data was already in memory
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? services : services.filter((s) => s.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="font-display text-3xl md:text-4xl text-teal-900">Pick the care that fits today</h1>
      </div>

      <div className="flex justify-center gap-2 mb-10 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              filter === cat ? "bg-teal-700 text-cream-50" : "bg-white border border-sage-300 text-teal-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((service) => (
          <ServiceCard key={service._id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default Services;
