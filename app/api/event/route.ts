import { connectDB } from "@/app/lib/db";
import { imageUpload } from "@/app/lib/storage.service";
import Event from "@/app/model/event.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try {
        await connectDB();

        const formData = await req.formData();

        let event;

        try {
            event = Object.fromEntries(formData.entries());
        } catch (error) {
            return NextResponse.json({message:"Invalid Json data format"},{status: 400});
        }

        const rawFile = formData.get('image');

        if (!(rawFile instanceof File) || rawFile.size === 0) {
            throw new Error('A non-empty image file is required.');
        }

        const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(rawFile.type)) {
            throw new Error('Only JPEG, PNG, and WebP images are allowed.');
        }

        if (rawFile.size > 5 * 1024 * 1024) {
            throw new Error('Image must be 5 MB or smaller.');
        }

        const uploadResult = await imageUpload(rawFile);

        if (!uploadResult.url) {
            throw new Error('ImageKit upload did not return a URL.');
        }

        event.image = uploadResult.url;

        const createEvent = await Event.create(event);

         return NextResponse.json({message:"Event created successfully"}, {status: 201})

    } catch (error) {
        console.log(error);
        return NextResponse.json({ message: "Event Creation Failed", error: error instanceof Error ? error.message : 'Unknown' }, { status: 500 });
    }
}

export async function GET(){
    try {

        await connectDB();
        const events = await Event.find().sort({createdAt: -1});

        return NextResponse.json({message: "Event fetched successfully", events},{status: 200});
    } catch (e) {
        return NextResponse.json({message: "Event fetching failed",error: e}, {status: 500});
    }
}
