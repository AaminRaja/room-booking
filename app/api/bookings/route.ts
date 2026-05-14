import { createBooking }
from "@/services/booking.service";

import { prisma }
from "@/lib/prisma";

import {
 startOfDay,
 endOfDay
} from "date-fns";

import { getUserId } from "@/lib/getUser";

//~ POST
export async function POST(
 req: Request
){
 try{
    const userId = await getUserId();

    if (!userId) {
        return Response.json(
            { error: "Unauthorized" },
            { status: 401 }
        );
    }
        const body = await req.json();
        
        const result = await createBooking({
            userId,
            startTime:new Date(
                body.startTime
            ),
            endTime:new Date(
                body.endTime
            )
        });

        return Response.json(
            result,
            {status:200}
        );

 } catch(error){

   return Response.json(
    {
      error:
      error instanceof Error
      ? error.message
      : "Something went wrong"
    },
    {status:400}
   );
 }
}

//~ GET
export async function GET(
 req: Request
){
 const { searchParams } =
   new URL(req.url);

 const date =
  searchParams.get("date");

 if(!date){
   return Response.json(
    {error:"Date required"},
    {status:400}
   );
 }

 const selectedDate =
   new Date(date);

 const bookings =
   await prisma.booking.findMany({
      where:{
       startTime:{
         gte:startOfDay(selectedDate),
         lte:endOfDay(selectedDate)
       }
      },
      orderBy:{
       startTime:"asc"
      }
   });

 return Response.json(
   bookings
 );
}