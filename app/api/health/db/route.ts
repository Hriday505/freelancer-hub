import {prisma} from '@/lib/prisma'
import { NextResponse } from 'next/server'



export async function GET(){


    try{

       const userCount = await prisma.user.count();
       return NextResponse.json({success:true,database:"connected",userCount})


    }catch(error){

    console.error("Database health check failed:", error)

    return NextResponse.json(
      {
        success: false,
        database: "disconnected",
      },
      { status: 500 }
    )




    }



}