import { prisma }
from "@/lib/prisma";

import { getUserId } from "@/lib/getUser";

export async function DELETE(
 req:Request,
//  {params}:{params:{id:string}}
    context: { params: Promise<{ id: string }> }
){

    try {
        const { id } = await context.params;
        const userId = await getUserId();

        if (!userId) {
            return Response.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const booking = await prisma.booking.findUnique({
             where: { id }
        });

        if (!booking) {
            return Response.json(
                { error: "Booking not found" },
                { status: 404 }
            );
        }

        // 🔥 ownership check
        if (booking.userId !== userId) {
            return Response.json(
                { error: "Forbidden" },
                { status: 403 }
            );
        }

        await prisma.booking.delete({
            where: { id }
        });

        return Response.json({
            success:true
        });
    } catch (error) {
        return Response.json(
            {
                error:
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            },
            { status: 400 }
        );
    }
}