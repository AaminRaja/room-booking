export type Booking = {
  id: string;
  userId: string;
  startTime: string;
  endTime: string;
  createdAt?: string;
};

export type CreateBookingInput = {
  userId: string;
  startTime: Date;
  endTime: Date;
};

export type SuggestedSlot = {
  start: Date;
  end: Date;
};

export type BookingResult =
  | {
      status: "confirmed";
    }
  | {
      status: "conflict";
      suggestion: SuggestedSlot;
    };