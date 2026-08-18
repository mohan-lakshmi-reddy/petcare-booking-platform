import { createContext, useContext, useState } from "react";
import { initialServices, nextMockId } from "../data/mockServices";

const AppDataContext = createContext(null);

export const AppDataProvider = ({ children }) => {
  // Everything below is just React state now. No fetch, no axios, no server.
  // Refreshing the page wipes all of it — that's expected for this demo mode.
  const [services] = useState(initialServices);
  const [pets, setPets] = useState([]);
  const [bookings, setBookings] = useState([]);

  // ---- Pets (replaces GET/POST/DELETE /api/pets) ----
  const addPet = (ownerEmail, petData) => {
    const pet = { _id: nextMockId(), owner: ownerEmail, ...petData };
    setPets((prev) => [pet, ...prev]);
    return pet;
  };

  const deletePet = (petId) => {
    setPets((prev) => prev.filter((p) => p._id !== petId));
  };

  const getPetsForUser = (ownerEmail) => pets.filter((p) => p.owner === ownerEmail);

  // ---- Bookings (replaces POST /api/bookings, GET /mine, GET /, PATCH /status) ----
  const createBooking = (customerEmail, bookingData) => {
    const pet = pets.find((p) => p._id === bookingData.pet);
    const service = services.find((s) => s._id === bookingData.service);
    const booking = {
      _id: nextMockId(),
      customer: customerEmail,
      pet,
      service,
      date: bookingData.date,
      timeSlot: bookingData.timeSlot,
      address: bookingData.address,
      notes: bookingData.notes,
      status: "Pending",
    };
    setBookings((prev) => [booking, ...prev]);
    return booking;
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings((prev) => prev.map((b) => (b._id === bookingId ? { ...b, status } : b)));
  };

  const getBookingsForUser = (customerEmail) => bookings.filter((b) => b.customer === customerEmail);

  return (
    <AppDataContext.Provider
      value={{
        services,
        pets,
        bookings,
        addPet,
        deletePet,
        getPetsForUser,
        createBooking,
        updateBookingStatus,
        getBookingsForUser,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
