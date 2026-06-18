import { RoomType, GalleryItem } from "./types";

export const HOTEL_INFO = {
  name: "CALGON HOTEL",
  location: "New Aatish Market, Jaipur, Rajasthan, India",
  address: "Plot No. 12, New Aatish Market, Mansarovar, Jaipur, Rajasthan - 302020",
  mainPhone: "+91 92169 31459",
  email: "mohitkumawat2311@gmail.com",
  tagline: "Experience unmatched hospitality with royal comfort in the Pink City.",
  exteriorImage: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200",
};

export const ROOMS_DATA: RoomType[] = [
  {
    id: "1 BHK",
    name: "Standard 1 BHK Suite",
    price: "₹1,999 / Night",
    description: "Elegant studio suite with comfortable king-size bed, private attached washroom, and high-speed Wi-Fi.",
    phone: "+91 92169 31459",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "2 BHK",
    name: "Classic 2 BHK Family Apartment",
    price: "₹3,499 / Night",
    description: "Multi-bedroom luxurious layout with detached living room, contemporary kitchen, and cozy sitout area.",
    phone: "+91 63784 10090",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "3 BHK",
    name: "Presidential 3 BHK Royal Residency",
    price: "₹5,499 / Night",
    description: "Supreme Jaipur hospitality over two floors featuring premium view balconies, massive common lounge, and luxury baths.",
    phone: "+91 94142 85112",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=600",
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600",
    label: "Lush Front Lobby",
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600",
    label: "Royal Dining Hall",
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=600",
    label: "Deluxe Premium Washroom",
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=600",
    label: "Cozy Garden Lounge",
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1445991842772-097fea258e7b?auto=format&fit=crop&q=80&w=600",
    label: "24/7 Concierge Desk",
  },
];

// Initial preseeded demo bookings stored locally
export const INITIAL_BOOKINGS = [
  {
    id: "bk-2051",
    fullName: "Aryan Sharma",
    phoneNumber: "+91 98765 43210",
    email: "sharma.aryan@example.com",
    checkInDate: "2026-06-25",
    checkOutDate: "2026-06-28",
    numberOfGuests: 2,
    roomType: "2 BHK" as const,
    idProofType: "Aadhar" as const,
    idProofNumber: "4509-3402-9854",
    paymentMethod: "PhonePe" as const,
    paymentStatus: "Paid" as const,
    bookingDate: "2026-06-15",
  },
  {
    id: "bk-2052",
    fullName: "Elena Rostova",
    phoneNumber: "+44 7911 123456",
    email: "elena.r@example.com",
    checkInDate: "2026-07-02",
    checkOutDate: "2026-07-10",
    numberOfGuests: 4,
    roomType: "3 BHK" as const,
    idProofType: "Passport" as const,
    idProofNumber: "GBR12093510",
    paymentMethod: "PayPal" as const,
    paymentStatus: "Paid" as const,
    bookingDate: "2026-06-16",
  },
  {
    id: "bk-2053",
    fullName: "Mohit Kumawat",
    phoneNumber: "+91 92169 31459",
    email: "mohitkumawat92@example.com",
    checkInDate: "2026-06-20",
    checkOutDate: "2026-06-22",
    numberOfGuests: 1,
    roomType: "1 BHK" as const,
    idProofType: "Voter ID" as const,
    idProofNumber: "JKP9085112",
    paymentMethod: "PhonePe" as const,
    paymentStatus: "Pending" as const,
    bookingDate: "2026-06-17",
  },
];
