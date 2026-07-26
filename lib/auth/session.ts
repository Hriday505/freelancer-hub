import crypto from "crypto"
import { prisma } from "@/lib/prisma"


export const SESSION_COOKIE_NAME = "jobpilot_session"

const SESSION_EXPIRES_IN_DAYS = 7


function generateSessionToken() {

  return crypto.randomBytes(32).toString("hex")

}



function hashSessionToken(token:string){

 return  crypto.createHash('sha256').update(token).digest("hex");

}


    function getSessionExpieryDate(){


    const expireAt = new Date()

    expireAt.setDate(expireAt.getDate() + SESSION_EXPIRES_IN_DAYS );

    return expireAt;

    }



export async function createSession(userId:string){


    const token = generateSessionToken();
    const hashedToken = hashSessionToken(token)

    await prisma.session.create({
         
        data:{
         
         sessionToken : hashedToken,
         userId,
         expires :getSessionExpieryDate()

        },

    })


    return token

}


export async function getSessionByToken(token:string,){

     const hashedToken = hashSessionToken(token)

     const session = await prisma.session.findUnique({

        where:{sessionToken:hashedToken,},
        include:{user:true}

     })


     if(!session) return null;

     if(session.expires < new Date()){

        await prisma.session.delete({

            where :{sessionToken:hashedToken}
        })

        return null

     }
    

     return session

}

export async function deleteSessionToken(token:string){

        const hashedToken = hashSessionToken(token)

        await prisma.session.deleteMany({

         where:{sessionToken:hashedToken}

        })

}