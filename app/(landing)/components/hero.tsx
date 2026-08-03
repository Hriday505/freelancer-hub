import { Compass, FileText, Target, Zap, Search, LayoutList, ArrowRight, ShieldCheck, Upload, FileSignature, SlidersHorizontal, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function Hero(){

  return(

      <section className="w-full px-6 py-20   md:py-32 bg-[#f7faf9]  max-w-4xl    lg:py-60 flex flex-col items-center text-center  mx-auto overflow-hidden">
        
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e1f2ed] text-[#11b880] text-xs font-semibold mb-8">
            <Zap className="w-4 h-4" />
            The smart way to navigate your career
          </div>
    
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8 text-[#17362d]">
            Find jobs that <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400">actually fit</span> your profile
          </h1>

       
    
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-12 text-balance leading-relaxed">
            JobPilot AI analyzes your resume, job goals, skills, and preferred locations to create a practical job search direction.
          </p>

          <div className="flex lg:flex-row flex-col gap-4 ">
             <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 group">
              Get Started
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <a href="#how-it-works" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-[#17362d] text-lg h-14 px-8">
              See How It Works
            </Button>
          </a>

          </div>

          <div className="w-full p-8  border-b-[0.1px] border-gray-300">

          </div>
         
        
           <p className="text-sm  mt-26 font-medium text-muted-foreground mb-6 uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Trusted across industries
          </p> 

          <p className="text-muted-foreground/80 max-w-2xl text-center">
            Built for developers, HR, sales, finance, marketing, operations, and all job seekers.
          </p>
      </section>



  )
    
}