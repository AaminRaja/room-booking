import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(
 req: Request
){
 try{

   const body =
    await req.json();

   const existingUser =
    await prisma.user.findUnique({
      where:{
        username: body.username
      }
    });

   if(existingUser){
      return Response.json(
       {
        error:"User exists"
       },
       {status:400}
      );
   }

   const hashedPassword =
      await bcrypt.hash(
         body.password,
         10
      );

   const user =
    await prisma.user.create({
      data:{
        username:body.username,
        password:hashedPassword
      }
    });

   return Response.json({
      id:user.id,
      username:user.username
   });

 }
 catch(error){

   return Response.json(
    {error:"Registration failed"},
    {status:500}
   );

 }

}