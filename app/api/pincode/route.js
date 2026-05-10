import { NextResponse } from "next/server";

export async function GET() {
    const pincodes = [110001, 400001, 600001, 700001, 560001];
return NextResponse.json(pincodes);
}