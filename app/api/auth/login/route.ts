import { prisma } from "@/lib/prisma"
import { loginSchema } from "@/lib/validations/auth";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createSession,SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { comparePassword } from "@/lib/auth/password";

const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7

export async function POST(request:Request){
    try{
        const body = await request.json();
        // Validate the incoming credentials before querying the database.
        const  validate =   loginSchema.safeParse(body);

        if (!validate.success) {
          return NextResponse.json(
        {
          success: false,
          message: validate.error.issues[0]?.message || "Invalid input",
        },
        { status: 400 }
          )
        }

        const {email,password} = validate.data

        // Look up the user by email. Users created with OAuth may not have a password.
        const user = await prisma.user.findUnique({
            where:{email} 
        })

        if(!user || !user.password){
            return NextResponse.json({success:false,message:'invalid credential'},{status:401})
        }

       // Compare the plain password from the request with the stored hash.
       const isPassWordValid = await comparePassword(password,user.password)

       if(!isPassWordValid){
           return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password",
        },
        { status: 401 }
      )
      
    }

      // Create a new session record and store the raw token in an httpOnly cookie.
      const sessionToken = await createSession(user.id)
      const cookiesStore = await cookies();

      cookiesStore.set(SESSION_COOKIE_NAME, sessionToken,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:'lax',
        path:'/',
        maxAge: SESSION_MAX_AGE_SECONDS

      }) 


      return NextResponse.json({
      success:true,
      message:'Logged in Sucessfully',
      user:{
          id:user.id,
          name:user.name,
          email:user?.email

      }

      })

      
    }catch(error){
         console.error("Login error:", error)

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    )
  }


}

    

