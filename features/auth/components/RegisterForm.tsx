"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FaGoogle } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import {useForm} from 'react-hook-form'
import {zodResolver} from "@hookform/resolvers/zod"
import { regsiterSchema, type RegisterInput} from '@/lib/validations/auth'
import { registerUser} from '@/features/auth/api/auth-api'





export default function RegisterForm() {


  const router = useRouter()
  const [errorMessage,setErrorMessage] = useState<string | null>(null)

  const from = useForm<RegisterInput>({

    resolver: zodResolver(regsiterSchema),
    defaultValues:{
      name:"",
      email:"",
      password:""
    } 

  })


   async function onSubmit(values:RegisterInput){

    try{

      setErrorMessage("")

      await registerUser(values)

      router.push('/login')



    }catch(error){

          
      setErrorMessage(error instanceof  Error? error.message : "soething went wrong")


    }


   }


    return (


        <>
        
         <section>

                   <>
           
    <Card className="lg:w-full max-w-md  flex justify-center m-8 shadow-2xl   h-full  p-10  space-y-3 rounded-xl bg-white text-gray-800">
                 
      <CardHeader>
        <CardTitle>
            <h2  className="text-center p-2 text-2xl font-semibold font-serif">  Create an Account</h2>
              <p  className="text-center  text-sm text-gray-600">Please Enter Your  details to create and Account</p>
            
            </CardTitle>
      

      </CardHeader>
        <form onSubmit={from.handleSubmit(onSubmit)}>
      <CardContent>
      



          <div className="flex flex-col gap-6">
                 <div className="grid gap-2">
              <Label htmlFor="email" className="text-gray-600">Your Name</Label>
              <Input
               className="border-1 border-gray-400 h-10   "
                id="name"
                type="name"
                placeholder="Your Name"
                {...from.register("name")}
                required
              />
              {from.formState.errors.name && (
                <p className="text-sm text-red-600">{from.formState.errors.name.message}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-gray-600">Email</Label>
              <Input
               className="border-1 border-gray-400 h-10   "
                id="email"
                type="email"
                placeholder="m@example.com"
                 {...from.register("email")}

                required
              />
              {from.formState.errors.email && (
                <p className="text-sm text-red-600">{from.formState.errors.email.message}</p>
              )}
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password" className="text-gray-600">Password</Label>
                {/* <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline "
                >
                  Forgot your password?
                </a> */}
              </div>
              <Input   className="border-1 border-gray-400 h-10" id="password" type="password" required  placeholder="Your Password"  {...from.register("password")}/>
              {from.formState.errors.password && (
                <p className="text-sm text-red-600">{from.formState.errors.password.message}</p>
              )}            
            </div>
          </div>
            <CardFooter className="flex-col gap-2">
        <Button type="submit" disabled={from.formState.isSubmitting} className="w-full h-10 text-lg">
        {from.formState.isSubmitting ? "Creating Account" :  "Sign In"}
        </Button>

        <Button variant="outline" className="w-full flex gap-4  h-10 text-lg">
           < FaGoogle className="size-6" />
           <span>Sign Up with Google</span> 
              {errorMessage && (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
               {errorMessage}
             </div>

              )}
        </Button>
             <Button variant="outline" className="w-full flex gap-4 h-10 text-lg">

                <FaLinkedin className="size-6" ></FaLinkedin>
                <span>  Sign Up with LinkedIn</span>

        </Button>
           <CardAction className="p-3 lg:text-lg text-center md:text:md text-[12px]">
           Already Have Logged In ? <Link href={""}> Login</Link>
        </CardAction>
      </CardFooter>
      
      </CardContent>
      </form> 
    </Card>

      
           </>

         </section>
        
        </>
    )



}