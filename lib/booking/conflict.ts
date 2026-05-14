import { Booking } from "@prisma/client";

export function hasConflict(
  bookings: Booking[],
  newStart: Date,
  newEnd: Date
): boolean {

  if (newStart >= newEnd) {
    throw new Error("Invalid time range");
  }

  return bookings.some(
    booking =>
      newStart < booking.endTime &&
      newEnd > booking.startTime
  );
}