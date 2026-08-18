import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await login(form.email, form.password);
      if (data.role !== "staff") {
        setError("This account doesn't have staff access.");
        return;
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-5 py-20">
      <h1 className="font-display text-3xl text-teal-900 text-center mb-2">Staff Login</h1>
      <p className="text-center text-sm text-ink-900/50 mb-8">admin@tailstown.com / Admin@12345</p>
      <form onSubmit={handleSubmit} className="bg-white border border-sage-300 rounded-2xl p-8 space-y-5">
        {error && <div className="bg-coral-500/10 text-coral-600 text-sm rounded-lg px-4 py-3">{error}</div>}
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="admin@tailstown.com"
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        />
        <input
          type="password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Password"
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        />
        <button type="submit" className="w-full bg-teal-900 text-cream-50 font-semibold py-3 rounded-full">
          Log in as staff
        </button>
      </form>
      <p className="text-center text-sm text-ink-900/60 mt-6">
        Not staff? <Link to="/login" className="text-coral-600 font-semibold">Customer login</Link>
      </p>
    </div>
  );
};

export default AdminLogin;
