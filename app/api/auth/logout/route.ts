import{ deleteSessionToken, SESSION_COOKIE_NAME} from "@/lib/auth/session"
import {cookies} from "next/headers"
import { NextResponse } from "next/server"



export async function POST(request:Request){



    try{

    const cookieStore = await cookies()

    // Read the current session token from the auth cookie, if one exists.
    const sessionToken =  cookieStore.get(SESSION_COOKIE_NAME)?.value
  
    if(sessionToken){

        // Remove the persisted session so the token can no longer be reused.
        await deleteSessionToken(sessionToken)

    }

     // Always clear the browser cookie, even if the database session was missing.
     cookieStore.delete(SESSION_COOKIE_NAME)

  return NextResponse.json({
      success: true,
      message: "Logged out successfully",
    })


    }catch(error){



    console.error("Logout error:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    )
  }


    }
   
