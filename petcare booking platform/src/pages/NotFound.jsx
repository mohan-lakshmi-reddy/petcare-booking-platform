import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="max-w-lg mx-auto px-5 py-32 text-center">
    <h1 className="font-display text-3xl text-teal-900 mb-3">This trail goes cold</h1>
    <Link to="/" className="inline-flex bg-teal-700 text-cream-50 font-semibold px-6 py-3 rounded-full">
      Back home
    </Link>
  </div>
);

export default NotFound;
