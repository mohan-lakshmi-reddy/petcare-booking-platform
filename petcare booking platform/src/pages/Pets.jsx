import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useAppData } from "../context/AppDataContext";

const SPECIES_OPTIONS = ["Dog", "Cat", "Bird", "Rabbit", "Other"];

const Pets = () => {
  const { user } = useAuth();
  const { getPetsForUser, addPet, deletePet } = useAppData();
  const [form, setForm] = useState({ name: "", species: "Dog", breed: "", age: "", notes: "" });

  const myPets = getPetsForUser(user.email);

  const handleAdd = (e) => {
    e.preventDefault();
    addPet(user.email, form); // was: await api.post("/pets", form)
    setForm({ name: "", species: "Dog", breed: "", age: "", notes: "" });
  };

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl text-teal-900 mb-8">My Pets</h1>

      <form onSubmit={handleAdd} className="bg-white border border-sage-300 rounded-2xl p-6 mb-8 space-y-4">
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Pet name"
          className="w-full rounded-lg border border-sage-300 px-3 py-2"
        />
        <select
          value={form.species}
          onChange={(e) => setForm({ ...form, species: e.target.value })}
          className="w-full rounded-lg border border-sage-300 px-3 py-2"
        >
          {SPECIES_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="submit" className="bg-teal-700 text-cream-50 font-semibold px-5 py-2.5 rounded-full">
          Add pet
        </button>
      </form>

      <div className="space-y-3">
        {myPets.map((pet) => (
          <div key={pet._id} className="bg-white border border-sage-300 rounded-2xl p-4 flex justify-between items-center">
            <span>{pet.name} — {pet.species}</span>
            <button onClick={() => deletePet(pet._id)} className="text-coral-600 text-sm font-semibold">
              Remove
            </button>
          </div>
        ))}
        {myPets.length === 0 && <p className="text-ink-900/50">No pets yet — add your first one above.</p>}
      </div>
    </div>
  );
};

export default Pets;
