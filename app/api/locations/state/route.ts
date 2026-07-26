import {NextRequest,NextResponse} from 'next/server'
import {getStateOption } from '@/lib/location/locatio-service'
import { URL } from 'url'





export async function GET(request:NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const countryCode = searchParams.get("countryCode") ?? "";

    if (!countryCode) {
      return NextResponse.json({ success: true, data: [] }, { status: 200 });
    }

    const states = await getStateOption(countryCode);

    return NextResponse.json({ success: true, data: states }, { status: 200 });
  } catch (error) {
    console.log("states fetch error", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch states" },
      { status: 500 }
    );
  }
}
