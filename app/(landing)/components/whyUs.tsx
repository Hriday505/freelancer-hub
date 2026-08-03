
import { Compass, FileText, Target, Zap, Search, LayoutList, ArrowRight, ShieldCheck, Upload, FileSignature, SlidersHorizontal, Settings, User } from "lucide-react";
import { WhyChooseUs } from "@/data/whyus";

export default function Whyus(){


    return (

        <>
     {/* Features */}
      <section id="features" className="py-24 bg-card border-y">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl text-[#17362d] font-display font-bold mb-4">Everything you need for a strategic search</h2>
            <p className="text-muted-foreground text-lg">Stop throwing applications into the void. Use AI to target the right roles with the right positioning.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WhyChooseUs.map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-background border hover-elevate transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#e1f2ed] text-[#11b880]  flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 " />
                </div>
                <h3 className="text-xl text-[#17362d] font-bold mb-3 flex items-center gap-2">
                  {feature.title}
                  {/* {feature.soon && <span className="text-[10px] bg-secondary px-2 py-0.5 rounded-full text-muted-foreground uppercase tracking-wider font-semibold">Soon</span>} */}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{feature.summery}</p>
              </div>
            ))}
          </div>
          
        </div>
      </section>


        
        </>
    )



}