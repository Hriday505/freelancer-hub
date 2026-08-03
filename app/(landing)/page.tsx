"use client"

import Navigation from "@/app/(landing)/components/nav";
import Hero from "@/app/(landing)/components/hero"
import Whyus from "./components/whyUs";
import Steps from "./components/steps";
import Pricing from "./components/pricing";
import Footer from "./components/footer";

export default function LandingPage() {


    return (


        <>
         <div className=" w-full bg-[#f7faf9] ">
         <Navigation></Navigation> 
         <Hero></Hero> 
         <Whyus></Whyus>
         <Steps></Steps>
         <Pricing></Pricing>
         <Footer></Footer>

         </div>
      
        </>
    )


}