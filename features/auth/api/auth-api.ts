import { Input } from "@/components/ui/input";
import { LoginInput,RegisterInput } from "@/lib/validations/auth";

type AuthResponse = {

    success: boolean,
    message:string,
    
    user?:{

        id:string
        name:string | null
        email:string
    }

}

    
async function HandleAuthResponse(response:Response):Promise<AuthResponse>{



    const data = await response.json();


    if(!response.ok){

        throw new Error (data.message || 'something went wrong')
    }


    return data

}


export async function registerUser(input:RegisterInput){


    const  response = await fetch('/api/auth/register',{
           method:'POST',
           headers:{

             'Content-Type': 'application/json'
           },
           
           body:JSON.stringify(input)

    })  


    return  HandleAuthResponse(response)


}


export async function loginUser(input:LoginInput){


    const  response = await fetch('/api/auth/login',{
           method:'POST',
           headers:{

             'Content-Type': 'application/json'
           },
           
           body:JSON.stringify(input)

    })  


    return  HandleAuthResponse(response)

}


export async function logoutUser(){


    const  response = await fetch('/api/auth/logout',{
           method:'POST',
       
    })  


    return  HandleAuthResponse(response)

}

