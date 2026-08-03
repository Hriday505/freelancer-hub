
import { Compass, FileText, Target, Zap, Search, LayoutList, ArrowRight, ShieldCheck, Upload, FileSignature, SlidersHorizontal, Settings, User } from "lucide-react";
import { OurSteps } from "@/data/steps";
export default function Steps(){


    return(


        <>
        
        <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl text-[#17362d]  font-display font-bold mb-4">How it works</h2>
          <p className="text-muted-foreground text-lg">From chaotic history to focused trajectory in five simple steps.</p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-border -translate-y-1/2 z-0" />
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {OurSteps.map((item) => (
              <div key={item.step} className="flex flex-row lg:flex-col items-center gap-6 lg:gap-4 text-left lg:text-center">
                <div className="w-16 h-16 rounded-full bg-card border-4 border-background shadow-sm flex items-center justify-center shrink-0 text-primary z-10 relative">
                  <item.icon className="w-6 h-6 text-[#11b880] " />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#17362d]   text-background text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1 text-[#17362d] ">{item.titel}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
        </>
    )


}