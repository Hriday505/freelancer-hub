"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FaGoogle } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import {useForm} from 'react-hook-form'
import { loginSchema, type LoginInput } from "@/lib/validations/auth"
import { loginUser } from "@/features/auth/api/auth-api"



export default function LoginForm() {


    const router = useRouter();

    const [errormessage, setErrorMessage] = useState<string | null>(null)

   
    const form =  useForm<LoginInput>({
     
      resolver:zodResolver(loginSchema),
      defaultValues:{
          email:"",
          password:""

      }

    })


    async function handleLogin(values:LoginInput){

      
      try{
    
           
        setErrorMessage(null)

       const  login =   await loginUser(values)

       if(login.success){

         
            router.push('/dashboard')
            router.refresh();
       }else{

        
          router.push('/login')

       }
       


      
      

      }catch(error){


        setErrorMessage(error instanceof  Error? error.message : "soething went wrong")


      }



    }


    return (


    <>        
    <Card className="lg:w-full max-w-md  flex justify-center m-8 shadow-2xl   h-full  p-10  space-y-3 rounded-xl bg-white text-gray-800 ">
                 
      <CardHeader>
        <CardTitle>
            <h2  className="text-center p-2 text-2xl font-semibold font-serif"> Login</h2>
              <p  className="text-center  text-sm text-gray-600">Please Enter Your  details to Login</p>
            
            </CardTitle>
      

      </CardHeader>
      <form onSubmit={form.handleSubmit( handleLogin)}>
      <CardContent>
    
          <div className="flex flex-col gap-6">

            
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-gray-600">Email</Label>
              <Input
               className="border-1 border-gray-400 h-10   "
                id="email"
                type="email"
                {...form.register('email')}
                placeholder="m@example.com"
                required
              />
              
              {form.formState.errors.email && (
                 <p className="text-sm text-red-600">{form.formState.errors.email.message}</p>
              ) }

            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password" className="text-gray-600">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline "
                >
                  Forgot your password?
                </a>
              </div>
              <Input   className="border-1 border-gray-400 h-10" id="password" type="password"  {...form.register('password')} required />
                  {form.formState.errors.password && (
                 <p className="text-sm text-red-600">{form.formState.errors.password.message}</p>
              ) }
            </div>
          </div>

          <CardFooter className="flex-col gap-2">
         
         {errormessage && (   <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
               {errormessage}

             </div>
            
            )}

        <Button type="submit"  disabled={form.formState.isSubmitting} className="w-full h-10 text-lg">
          { form.formState.isSubmitting ? "Logging" :  "Login"}
        </Button>
        <Button variant="outline" className="w-full flex gap-4  h-10 text-lg">
           < FaGoogle className="size-6" />
           <span>Login with Go  ogle</span> 
       
        </Button>
             <Button variant="outline" className="w-full flex gap-4 h-10 text-lg">
                <FaLinkedin className="size-6" ></FaLinkedin>
                <span>  Login with LinkedIn</span>
        </Button>
           < CardAction className="p-7 lg:text-md md:text:md text-[15px] ">
             Have nor Registered Yet ? <Link href={""}>Register</Link> 
        </ CardAction>
      </CardFooter>
      
      </CardContent>
    </form>
    </Card>

      
           </>

    )


}