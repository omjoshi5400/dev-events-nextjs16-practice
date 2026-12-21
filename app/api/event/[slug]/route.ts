import { connectDB } from "@/app/lib/db";
import Event, { IEvent } from "@/app/model/event.model";
import { NextRequest, NextResponse } from "next/server";

type RouteParams = {
    params: Promise<{
        slug: string
    }>;
};

export async function GET(req: NextRequest, { params }: RouteParams): Promise<NextResponse> {
    try {
        await connectDB();
        const { slug } = await params;

        if (!slug) {
            return NextResponse.json({ message: "Invalid or missing Slug parameter" }, { status: 400 });
        }

        const sanitizeSlug = slug.trim().toLowerCase();

        const event: IEvent = await Event.findOne({ slug: sanitizeSlug }).lean();

        if (!event) {
            return NextResponse.json({ message: `Event with slug ${sanitizeSlug} not found` }, { status: 400 });
        }

        return NextResponse.json({
            message: "Event fetched successfully",
            event
        },
            {
                status: 200
            });

    } catch (e) {
        return NextResponse.json({ message: "An unexpected error occurred" }, { status: 500 });
    }
}
