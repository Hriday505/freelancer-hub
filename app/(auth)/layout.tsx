import { Compass } from "lucide-react";
import Link from "next/link";

export  default function AuthLayout({ children, title, subtitle }: { children: React.ReactNode, title: string, subtitle: string }){



      return (
     <>
     <div className="min-h-[100dvh] w-full flex flex-col md:flex-row bg-background">
      {/* Left panel - Branding/Benefits */}
      <div className="md:w-1/2 lg:w-[45%] bg-[#11b880] p-8 md:p-16 flex flex-col text-primary-foreground">
        <Link href="/">
          <div className="flex items-center gap-2 font-display font-bold text-2xl mb-12 cursor-pointer w-fit">
            <Compass className="w-8 h-8" />
            JobPilot AI
          </div>
        </Link>
        
        <div className="mt-auto mb-auto md:mb-0 max-w-md">
          <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-6">
            Stop guessing. Start targeting.
          </h1>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Your resume holds the clues. Our AI finds the patterns. Turn your unstructured experience into a laser-focused job search strategy.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0 font-bold">1</div>
              <div>
                <h3 className="font-semibold text-lg">Upload Resume</h3>
                <p className="text-primary-foreground/70 text-sm">We extract your skills and experience instantly.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0 font-bold">2</div>
              <div>
                <h3 className="font-semibold text-lg">Set Goals</h3>
                <p className="text-primary-foreground/70 text-sm">Tell us where you want to go and what you want.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0 font-bold">3</div>
              <div>
                <h3 className="font-semibold text-lg">Get Blueprint</h3>
                <p className="text-primary-foreground/70 text-sm">Receive a targeted, actionable job search strategy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="md:w-1/2 lg:w-[55%] flex items-center justify-center p-8 md:p-16 bg-card relative">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold font-display mb-2">{title}</h2>
            <p className="text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
        
        </>
    )

}


