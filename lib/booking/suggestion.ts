import { Booking } from "@prisma/client";
import { SuggestedSlot } from "@/types/booking";

export function suggestSlot(
 bookings: Booking[],
 requestedStart: Date,
 requestedEnd: Date
): SuggestedSlot {

 const duration =
   requestedEnd.getTime() -
   requestedStart.getTime();

 let currentStart = requestedStart;

 for (const booking of bookings) {

   if (currentStart >= booking.endTime) {
      continue;
   }

   if (
     currentStart.getTime() + duration <=
     booking.startTime.getTime()
   ) {
      return {
        start: currentStart,
        end: new Date(
          currentStart.getTime() + duration
        )
      };
   }

   currentStart = booking.endTime;
 }

 return {
   start: currentStart,
   end: new Date(
      currentStart.getTime() + duration
   )
 };
}