export interface Ride {
  id: string;
  date: string;
  pickup: string;
  dropoff: string;
  driver: string;
  driverAvatar: string;
  driverRating: number;
  driverVehicle: string;
  driverPlate: string;
  status: "completed" | "cancelled" | "ongoing";
  fare: number;
  distance: string;
  duration: string;
  rideType: "Economy" | "Premium" | "SUV";
  paymentMethod: string;
  userRating?: number;
}

export interface RideRequest {
  id: string;
  rider: string;
  riderAvatar: string;
  pickup: string;
  dropoff: string;
  fare: number;
  distance: string;
  eta: string;
  rideType: string;
}

export const LOCATIONS = [
  "Connaught Place, New Delhi",
  "India Gate, New Delhi",
  "Indira Gandhi International Airport, Delhi",
  "Hauz Khas Village, Delhi",
  "Khan Market, New Delhi",
  "Lajpat Nagar Metro Station",
  "Cyber City, Gurugram",
  "Noida Sector 18",
  "Dwarka Sector 12, Delhi",
  "Saket Mall, Delhi",
  "Rajiv Chowk Metro Station",
  "Rohini West Metro Station",
  "Vasant Kunj, Delhi",
  "Greater Kailash II",
  "Nehru Place, Delhi",
  "South Extension, Delhi",
  "Karol Bagh, Delhi",
  "Janakpuri, Delhi",
];

export const MOCK_RIDES: Ride[] = [
  { id: "R001", date: "2024-12-10T09:30:00", pickup: "Connaught Place, New Delhi", dropoff: "IGI Airport, Delhi", driver: "Ravi Kumar", driverAvatar: "https://ui-avatars.com/api/?name=Ravi+Kumar&background=3b82f6&color=fff", driverRating: 4.9, driverVehicle: "Toyota Innova", driverPlate: "DL 3C AB 1234", status: "completed", fare: 580, distance: "22.4 km", duration: "38 min", rideType: "Premium", paymentMethod: "Visa •••• 4242" },
  { id: "R002", date: "2024-12-08T14:15:00", pickup: "Lajpat Nagar Metro Station", dropoff: "Cyber City, Gurugram", driver: "Amit Singh", driverAvatar: "https://ui-avatars.com/api/?name=Amit+Singh&background=10b981&color=fff", driverRating: 4.7, driverVehicle: "Maruti Swift Dzire", driverPlate: "HR 26 CD 5678", status: "completed", fare: 320, distance: "14.2 km", duration: "28 min", rideType: "Economy", paymentMethod: "UPI" },
  { id: "R003", date: "2024-12-06T18:45:00", pickup: "Khan Market", dropoff: "Dwarka Sector 12", driver: "Suresh Patel", driverAvatar: "https://ui-avatars.com/api/?name=Suresh+Patel&background=8b5cf6&color=fff", driverRating: 4.5, driverVehicle: "Honda City", driverPlate: "DL 5S EF 9012", status: "cancelled", fare: 0, distance: "18.8 km", duration: "—", rideType: "Economy", paymentMethod: "Cash" },
  { id: "R004", date: "2024-12-05T11:00:00", pickup: "Saket Mall", dropoff: "Noida Sector 18", driver: "Pradeep Sharma", driverAvatar: "https://ui-avatars.com/api/?name=Pradeep+Sharma&background=f59e0b&color=fff", driverRating: 4.8, driverVehicle: "Toyota Fortuner", driverPlate: "UP 16 GH 3456", status: "completed", fare: 445, distance: "19.1 km", duration: "45 min", rideType: "SUV", paymentMethod: "Mastercard •••• 5678" },
  { id: "R005", date: "2024-12-03T20:30:00", pickup: "Hauz Khas Village", dropoff: "Rajiv Chowk Metro", driver: "Vikram Yadav", driverAvatar: "https://ui-avatars.com/api/?name=Vikram+Yadav&background=ef4444&color=fff", driverRating: 4.6, driverVehicle: "Hyundai Verna", driverPlate: "DL 8C IJ 7890", status: "completed", fare: 180, distance: "7.3 km", duration: "22 min", rideType: "Economy", paymentMethod: "UPI" },
  { id: "R006", date: "2024-11-28T08:00:00", pickup: "Vasant Kunj, Delhi", dropoff: "Nehru Place, Delhi", driver: "Deepak Mehta", driverAvatar: "https://ui-avatars.com/api/?name=Deepak+Mehta&background=06b6d4&color=fff", driverRating: 4.4, driverVehicle: "Tata Nexon", driverPlate: "DL 2C KL 2345", status: "completed", fare: 240, distance: "9.5 km", duration: "25 min", rideType: "Economy", paymentMethod: "Visa •••• 4242" },
];

export const MOCK_REQUESTS: RideRequest[] = [
  { id: "REQ001", rider: "Priya Sharma", riderAvatar: "https://ui-avatars.com/api/?name=Priya+Sharma&background=ec4899&color=fff", pickup: "Vasant Kunj, Delhi", dropoff: "Nehru Place, Delhi", fare: 240, distance: "9.2 km", eta: "~18 min", rideType: "Economy" },
  { id: "REQ002", rider: "Arjun Mehta", riderAvatar: "https://ui-avatars.com/api/?name=Arjun+Mehta&background=6366f1&color=fff", pickup: "Rohini West Metro", dropoff: "Connaught Place", fare: 380, distance: "16.5 km", eta: "~30 min", rideType: "Premium" },
  { id: "REQ003", rider: "Ananya Gupta", riderAvatar: "https://ui-avatars.com/api/?name=Ananya+Gupta&background=f97316&color=fff", pickup: "Greater Kailash II", dropoff: "Cyber City, Gurugram", fare: 520, distance: "24.3 km", eta: "~42 min", rideType: "SUV" },
];

export const RIDE_TYPES = [
  { id: "Economy", label: "Economy", emoji: "🚗", capacity: "4 seats", eta: "4–6 min", base: 50, perKm: 12, desc: "Affordable everyday rides" },
  { id: "Premium", label: "Premium", emoji: "✨", capacity: "4 seats", eta: "3–5 min", base: 80, perKm: 20, desc: "Comfortable & stylish cars" },
  { id: "SUV", label: "SUV", emoji: "🚙", capacity: "6 seats", eta: "6–10 min", base: 100, perKm: 28, desc: "Spacious for groups & luggage" },
];

export function calcFare(distanceKm: number, rideType: string): number {
  const rt = RIDE_TYPES.find(r => r.id === rideType) || RIDE_TYPES[0];
  return Math.round(rt.base + distanceKm * rt.perKm);
}

export function fmtCurrency(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export function fmtDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function statusBadge(s: string) {
  if (s === "completed") return "badge-green";
  if (s === "cancelled") return "badge-red";
  return "badge-orange";
}
