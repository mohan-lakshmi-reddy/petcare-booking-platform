import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useAppData } from "../context/AppDataContext";

const TIME_SLOTS = ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"];

const BookService = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { services, getPetsForUser, createBooking } = useAppData();

  const service = services.find((s) => s._id === serviceId);
  const myPets = getPetsForUser(user.email);

  const [form, setForm] = useState({ pet: myPets[0]?._id || "", date: "", timeSlot: "", address: "", notes: "" });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    createBooking(user.email, { ...form, service: serviceId }); // was: await api.post("/bookings", ...)
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <h1 className="font-display text-3xl text-teal-900 mb-4">Booking sent!</h1>
        <button onClick={() => navigate("/bookings")} className="bg-teal-700 text-cream-50 font-semibold px-6 py-3 rounded-full">
          View my bookings
        </button>
      </div>
    );
  }

  if (myPets.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <p className="mb-4">Add a pet before booking a service.</p>
        <button onClick={() => navigate("/pets")} className="bg-coral-500 text-white font-semibold px-5 py-2.5 rounded-full">
          Add a pet
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl text-teal-900 mb-8">Book: {service.name}</h1>
      <form onSubmit={handleSubmit} className="bg-white border border-sage-300 rounded-2xl p-8 space-y-5">
        <select
          value={form.pet}
          onChange={(e) => setForm({ ...form, pet: e.target.value })}
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        >
          {myPets.map((pet) => (
            <option key={pet._id} value={pet._id}>{pet.name}</option>
          ))}
        </select>
        <input
          type="date"
          required
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        />
        <select
          required
          value={form.timeSlot}
          onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        >
          <option value="">Select a time</option>
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>
        <input
          required
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="Address"
          className="w-full rounded-lg border border-sage-300 px-4 py-2.5"
        />
        <button type="submit" className="w-full bg-coral-500 text-white font-semibold py-3 rounded-full">
          Confirm booking — ${service.price}
        </button>
      </form>
    </div>
  );
};

export default BookService;
