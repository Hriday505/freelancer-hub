import {ProfileDraftOutput} from '@/lib/validations/resumedraft'

import { ProfileInput } from '@/lib/validations/profile'

type ExtractResumeResponse = {

  success: boolean;
  message: string;
  resumeText:string
}

type  GenerateProfileDraftResponse = {

  success: boolean;
  message: string;
  profileDraft:ProfileDraftOutput
}


type  ProfileResponse  = {
    
    success: boolean;
    message: string;
    profile: ProfileInput

}


export async function  handleProfileResponse<T>(response:Response):Promise<T>{


    const data = await response.json()

   if(!response.ok){

      throw new Error(data.message || "Something went wrong")

   }


   return data

}



export async function  extractResume(file:File){


  const formData = new FormData()

  formData.append('resume',file)

   const  response = await  fetch('/api/profile/extract-resume',{

              method:'POST',
              body:formData
   })



   return handleProfileResponse<ExtractResumeResponse>(response)


}



export async function generateProfileDraft(resumeText:string){


    const response = await fetch('/api/profile/generate-draft',{

           method:"POST" ,
           headers:{

            "Content-Type":'application/json'

           },
           body:JSON.stringify({resumeText}) 

    });


    return   handleProfileResponse<GenerateProfileDraftResponse>(response)



}



export async function saveProfile(profileData:ProfileInput){



const response = await fetch('/api/profile',{

     method:'POST',
     headers:{

          "Content-Type":'application/json'
     },
     body:JSON.stringify(profileData)

})


return handleProfileResponse<ProfileResponse >(response)

}


export async function getProfile(){



const response = await fetch('/api/profile')


return handleProfileResponse<ProfileResponse >(response)

}



