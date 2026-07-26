import { NextResponse } from "next/server";
import { getCountryOption } from "@/lib/location/locatio-service";



export async function GET() {
  try {
    const countries = getCountryOption();

    return NextResponse.json(
      {
        success: true,
        data: countries,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("countries fetch error", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch countries",
      },
      { status: 500 }
    );
  }
}