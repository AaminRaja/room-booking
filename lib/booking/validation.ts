export function validateBooking(
 start: Date,
 end: Date
){
 if(start >= end){
   throw new Error(
    "Invalid time range"
   );
 }

 const duration =
  (end.getTime()-start.getTime())
  /60000;

 if(duration > 120){
   throw new Error(
    "Max 2 hours allowed"
   );
 }

 if(
   start.getMinutes()%5 !== 0 ||
   end.getMinutes()%5 !== 0
 ){
   throw new Error(
    "Use 5 minute increments"
   );
 }
}