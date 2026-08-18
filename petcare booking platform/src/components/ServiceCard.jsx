import { Link } from "react-router-dom";

const ServiceCard = ({ service }) => (
  <div className="bg-white rounded-2xl border border-sage-300 p-6 flex flex-col">
    <span className="text-xs font-semibold uppercase text-teal-600">{service.category}</span>
    <h3 className="font-display text-xl text-ink-900 mt-1 mb-2">{service.name}</h3>
    <p className="text-sm text-ink-900/70 flex-1">{service.description}</p>
    <div className="flex items-center justify-between mt-5 pt-4 border-t border-sage-200">
      <span className="font-display text-2xl text-teal-800">${service.price}</span>
      <Link to={`/book/${service._id}`} className="text-sm font-semibold text-coral-600">Book</Link>
    </div>
  </div>
);

export default ServiceCard;
