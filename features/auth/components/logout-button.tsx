"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { logoutUser } from "../api/auth-api";




export function  LogoutButton(){

    const [loading,setLoading] = useState<boolean>(false)
    const router = useRouter()

     async  function handleLogout(){


        try{

           setLoading(true);
           await logoutUser();

           router.push("/login")
           router.refresh()




        }catch(error){


           console.error('logout failed',error)


        }finally{


            setLoading(false)
        }


    }


    return (

            <>
            
            <Button onClick={handleLogout} type="button" variant="outline" disabled={loading}>

            {loading ? 'Logging out' : 'Log Out'}
            </Button>
            
            </>




    )



}
