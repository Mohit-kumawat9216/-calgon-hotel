export type RoomTypeKey = "1 BHK" | "2 BHK" | "3 BHK";

export interface RoomType {
  id: RoomTypeKey;
  name: string;
  price: string;
  description: string;
  phone: string;
  image: string;
}

export interface Booking {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  roomType: RoomTypeKey;
  idProofType: "Aadhar" | "Passport" | "Voter ID";
  idProofNumber: string;
  paymentMethod: "PhonePe" | "PayPal" | null;
  paymentStatus: "Paid" | "Pending";
  bookingDate: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  label: string;
}
