import { useAuth } from "../context/AuthContext";
import { useAppData } from "../context/AppDataContext";

const MyBookings = () => {
  const { user } = useAuth();
  const { getBookingsForUser, updateBookingStatus } = useAppData();
  const myBookings = getBookingsForUser(user.email);

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl text-teal-900 mb-8">My Bookings</h1>
      <div className="space-y-4">
        {myBookings.map((booking) => (
          <div key={booking._id} className="bg-white border border-sage-300 rounded-2xl p-6">
            <h3 className="font-display text-lg">{booking.service.name}</h3>
            <p className="text-sm text-ink-900/50">For {booking.pet.name} — {booking.status}</p>
            {["Pending", "Confirmed"].includes(booking.status) && (
              <button
                onClick={() => updateBookingStatus(booking._id, "Cancelled")}
                className="text-coral-600 text-sm font-semibold mt-2"
              >
                Cancel booking
              </button>
            )}
          </div>
        ))}
        {myBookings.length === 0 && <p className="text-ink-900/50">No bookings yet.</p>}
      </div>
    </div>
  );
};

export default MyBookings;
