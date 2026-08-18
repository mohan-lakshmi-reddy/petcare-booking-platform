import { useAppData } from "../context/AppDataContext";

const STATUS_FLOW = ["Pending", "Confirmed", "Completed", "Cancelled"];

const Dashboard = () => {
  const { bookings, updateBookingStatus } = useAppData(); // was: await api.get("/bookings")

  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl text-teal-900 mb-8">All Bookings</h1>
      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking._id} className="bg-white border border-sage-300 rounded-2xl p-6">
            <h3 className="font-display text-lg">{booking.service.name}</h3>
            <p className="text-sm text-ink-900/50">
              {booking.customer} · For {booking.pet.name} · {booking.status}
            </p>
            <div className="flex gap-2 mt-3">
              {STATUS_FLOW.map((status) => (
                <button
                  key={status}
                  onClick={() => updateBookingStatus(booking._id, status)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${
                    booking.status === status ? "bg-teal-700 text-cream-50" : "border-sage-300 text-teal-800"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        ))}
        {bookings.length === 0 && <p className="text-ink-900/50">No bookings yet.</p>}
      </div>
    </div>
  );
};

export default Dashboard;
