
import { Compass, FileText, Target, Zap, Search, LayoutList, ArrowRight, ShieldCheck, Upload, FileSignature, SlidersHorizontal, Settings, User } from "lucide-react";
import Link from "next/link";
export  default function Footer(){


    return(

        <>
      <footer className="py-12 border-t mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-display font-bold text-lg text-foreground">
            <Compass className="w-5 h-5 text-[#11b880]" />
            <span className="text-[#11b880]">JobPilot AI</span> 
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <Link href="/auth/login" className="hover:text-foreground">Login</Link>
            <Link href="/auth/register" className="hover:text-foreground">Register</Link>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} JobPilot AI. All rights reserved.
          </p>
        </div>
      </footer>
        </>
    )

}