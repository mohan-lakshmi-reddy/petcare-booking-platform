import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await register(form.name, form.email, form.password, form.phone);
      navigate("/services");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-5 py-20">
      <h1 className="font-display text-3xl text-teal-900 text-center mb-8">Join Tail's Town</h1>
      <form onSubmit={handleSubmit} className="bg-white border border-sage-300 rounded-2xl p-8 space-y-5">
        {error && <div className="bg-coral-500/10 text-coral-600 text-sm rounded-lg px-4 py-3">{error}</div>}
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Full name"
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        />
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        />
        <input
          type="password"
          required
          minLength={6}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Password"
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        />
        <button type="submit" className="w-full bg-coral-500 text-white font-semibold py-3 rounded-full">
          Create account
        </button>
      </form>
      <p className="text-center text-sm text-ink-900/60 mt-6">
        Already have an account? <Link to="/login" className="text-coral-600 font-semibold">Log in</Link>
      </p>
    </div>
  );
};

export default Register;
