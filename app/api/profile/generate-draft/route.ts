import { getCurrentUser } from "@/lib/auth/current-user"
import { NextResponse } from "next/server"
import {  resumeDraftInputSchema, profileDraftOutputSchema} from "@/lib/validations/resumedraft"
import buildProfileDraftPrompt from '@/lib/ai/prompts/profile-draft-prompt'
import { generateGeminiText} from '@/lib/ai/gemini'



export async function POST(request:Request){



    try{

        const user = await getCurrentUser();

        if(!user){

            return NextResponse.json({success:false,message:'please login first'},{status:401})
        }


        const response  = await request.json();
        
        const  validate =    resumeDraftInputSchema.safeParse(response)

        if(!validate.success) {

            return NextResponse.json({success:false,message:validate.error.issues[0]?.message ||'invalid data'},{status:400})
        } 



        const prompt =   buildProfileDraftPrompt(validate.data.resumeText)

        const aiText =  await   generateGeminiText(prompt)

        let parsedAiDraft 

       try{

        parsedAiDraft = JSON.parse(aiText)

       }catch(error){

          return NextResponse.json(
    {
      success: false,
      message: "AI returned invalid JSON",
    },
    { status: 502 }
     )

       }

   
       const finalDraft = {...parsedAiDraft,resumeText:validate.data.resumeText}
       const finalValidation = profileDraftOutputSchema.safeParse(finalDraft)


       if(!finalValidation.success){
         
         return NextResponse.json(
    {
      success: false,
      message: "Generated profile draft is invalid",
    },
    { status: 502 }


   )

  
  }


        return NextResponse.json({success:true,message:' resume text validate sucessfully',profileDraft:finalValidation.data})


        }catch(error){


        console.log('generate draft error',error)

        return NextResponse.json(    { success: false, message: "Something went wrong" },{ status: 500 })


    }
    


    }




