import { Link, NavLink, useNavigate } from "react-router-dom";
import { PawPrint } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-full text-sm font-medium ${isActive ? "bg-teal-700 text-cream-50" : "text-teal-800 hover:bg-sage-200"}`;

  return (
    <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur border-b border-sage-300">
      <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-700 text-cream-50">
            <PawPrint className="w-5 h-5" />
          </span>
          <span className="font-display text-xl font-semibold text-teal-900">Tail's Town</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/services" className={linkClass}>Services</NavLink>
          {user && <NavLink to="/pets" className={linkClass}>My Pets</NavLink>}
          {user && <NavLink to="/bookings" className={linkClass}>My Bookings</NavLink>}
          {user?.role === "staff" && <NavLink to="/dashboard" className={linkClass}>Staff Dashboard</NavLink>}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-teal-800">Hi, {user.name.split(" ")[0]}</span>
              <button onClick={() => { logout(); navigate("/"); }} className="text-sm font-medium text-coral-600">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-teal-800">Log in</Link>
              <Link to="/register" className="text-sm font-semibold bg-coral-500 text-white px-4 py-2 rounded-full">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
