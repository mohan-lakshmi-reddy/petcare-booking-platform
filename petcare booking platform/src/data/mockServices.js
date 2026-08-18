// This replaces the "services" collection that used to live in MongoDB.
// It's just a plain array sitting in memory now.

let idCounter = 1;
const nextId = () => String(idCounter++);

export const initialServices = [
  {
    _id: nextId(),
    name: "Home Feeding Visit",
    category: "Feeding",
    description: "A caring sitter drops by to feed your pet on schedule, refresh water, and send you a photo update.",
    price: 15,
    durationMinutes: 20,
  },
  {
    _id: nextId(),
    name: "Neighborhood Walk",
    category: "Walking",
    description: "A brisk, leash-guided walk around your block to burn energy and keep tails wagging.",
    price: 20,
    durationMinutes: 30,
  },
  {
    _id: nextId(),
    name: "Extended Adventure Walk",
    category: "Walking",
    description: "A longer walk with time at a nearby park for sniffing, play, and socializing.",
    price: 35,
    durationMinutes: 60,
  },
  {
    _id: nextId(),
    name: "Overnight Boarding",
    category: "Boarding",
    description: "A safe, comfortable overnight stay at a vetted host home, with daily updates and photos.",
    price: 55,
    durationMinutes: 1440,
  },
  {
    _id: nextId(),
    name: "Weekend Boarding Package",
    category: "Boarding",
    description: "Two nights of boarding care including feeding, walks, and playtime — perfect for short trips away.",
    price: 100,
    durationMinutes: 2880,
  },
];

export const nextMockId = nextId;
