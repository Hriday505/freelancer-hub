"use client"

import ReviewForm from  "@/features/profile/components/profile-review-form"
import { useEffect, useState } from "react"

import {profileDraftOutputSchema,type ProfileDraftOutput} from "@/lib/validations/resumedraft"
import { useRouter } from "next/navigation"




export default function Review(){


    const router = useRouter();

    const [profileDraft, setProfileDraft] = useState<ProfileDraftOutput | null>(null)
    const [error, setError] = useState<string | null>(null)

    useEffect(()=>{
    
      const draftData = sessionStorage.getItem('job_profile_draft')

      if (!draftData) {
      setError("No profile draft found")
      router.push("/profile")
      return
    }




    try{


      const parseData =  JSON.parse(draftData);
      const validateData = profileDraftOutputSchema.safeParse(parseData)

      if(!validateData.success){

       setError("Invalid draft data")
        router.push("/profile")
        return

      }

       setProfileDraft(validateData.data)



    }catch(error){


      setError("Something went wrong while loading draft")
      router.push("/profile")


    }


    },[router])

      if (error) {
    return <p>{error}</p>
  }

  if (!profileDraft) {
    return <p>Loading...</p>
  }


 return (



    <>
    
    <ReviewForm  profileDraft={profileDraft}></ReviewForm>


    </>
 )

    



}