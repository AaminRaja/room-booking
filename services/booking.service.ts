import { prisma } from "@/lib/prisma";
import { hasConflict } from "@/lib/booking/conflict";
import { suggestSlot } from "@/lib/booking/suggestion";
import { validateBooking } from "@/lib/booking/validation";

import {
 CreateBookingInput,
 BookingResult
} from "@/types/booking";

import {
 startOfDay,
 endOfDay
} from "date-fns";

export async function createBooking(
 data: CreateBookingInput
): Promise<BookingResult> {

 validateBooking(
   data.startTime,
   data.endTime
 );

 const bookings = await prisma.booking.findMany({
   where:{
      startTime:{
        gte: startOfDay(data.startTime),
        lte: endOfDay(data.startTime)
      }
   },
   orderBy:{
      startTime:"asc"
   }
 });

 if(
   !hasConflict(
      bookings,
      data.startTime,
      data.endTime
   )
 ){
   await prisma.booking.create({
     data:{
       userId:data.userId,
       startTime:data.startTime,
       endTime:data.endTime
     }
   });

   return {
      status:"confirmed"
   };
 }

 const suggestion = suggestSlot(
    bookings,
    data.startTime,
    data.endTime
 );

 return {
   status:"conflict",
   suggestion
 };
}