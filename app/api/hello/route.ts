import { NextResponse } from "next/server";
export async function GET(request: Request) {
    console.log("Received GET request with URL:", request.url);
    const searchParams = new URL(request.url).searchParams;
    const name = searchParams.get("name") || "John Doe";
    return NextResponse.json({ message: `Hello, ${name}!` });
}

export async function POST(request: Request) {
    const { name } = await request.json();
    return NextResponse.json({ message: `Hello, ${name}!` });
}