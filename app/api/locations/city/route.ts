import { NextResponse, NextRequest } from "next/server";
import {getcityOption } from "@/lib/location/locatio-service";




export async function  GET( request:NextRequest){



    try{

        const {searchParams} = new URL(request.url);

        const countryCode = searchParams.get("countryCode") ?? "";
         const stateCode = searchParams.get("stateCode") ?? "";


         if (!countryCode && !stateCode) {
          
            return NextResponse.json(
          {
          success: true,
          data: [],
        },
        { status: 200 }
      );
    }


    const city = await getcityOption(countryCode,stateCode);

        return NextResponse.json(
      {
        success: true,
        data: city,
      },
      { status: 200 }
    );


    }catch(error){

       console.log("states fetch error", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch states",
      },
      { status: 500 }
    );
  }

}