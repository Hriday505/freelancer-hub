"use client"
import { Compass } from "lucide-react"
import {Menue} from '@/data/nav'
import Link from "next/link"
import { Button } from "@/components/ui/button"


export default function NavBar() {



    return (


        <>
        <header className="flex fixed flex-row items-center justify-between w-full p-4 bg-white/40 backdrop-blur-md shadow-md dark:bg-black">
         
          <div className="flex gap-2  px-8">
            <Compass width={28} height={28} className=" text-[#11b880] "></Compass> 
            <span className="text-[#11b880] text-xl font-bold">JobPilot AI</span>
          </div>

          <div className="flex gap-16">

             {Menue.map((item)=> (

                <Link href={'/'}>
                   <ul>
                    <li className="text-gray-600 text-md hover:text-black ">{item.title}</li>
                   </ul>
                </Link>
             ))}
          
          </div>

          <div className="flex gap-4 px-8  ">
           <Link href='/login'>
            <Button variant="ghost"><span className="text-[15px]">Login</span></Button>
           </Link>  

           <Link href='/register'>
            
            <Button ><span className="text-[15px]">Get Started</span></Button>
           </Link>
            
          </div>
       

        </header>
           
        </>
    )



}


