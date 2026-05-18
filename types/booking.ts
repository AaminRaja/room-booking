export interface Booking {
  id: string;
  startTime: string;
  endTime: string;
  createdAt: string;
  userId: string;
  user: {
    username: string;
  };
}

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
