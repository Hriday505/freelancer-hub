import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Compass, Check, FileText, Target, Zap, Search, LayoutList, ArrowRight, ShieldCheck, Upload, FileSignature, SlidersHorizontal, Settings, User } from "lucide-react";
import { PricingFeature } from "@/data/pricing";
export default function Pricing(){


    return (

        <>
        {/* Pricing Preview */}
      <section id="pricing" className="py-24 bg-card border-t text-center px-6">
        <h2 className="text-3xl font-display font-bold mb-6 text-[#17362d] ">Simple Pricing</h2>
        <div className="max-w-md mx-auto p-8 rounded-2xl bg-background border shadow-lg">
          <div className="text-4xl font-bold mb-2 text-[#17362d]">Free now</div>
          <p className="text-muted-foreground mb-8">Premium tools coming later.</p>
          <ul className="space-y-4 text-left mb-8 text-[#17362d]">
            {PricingFeature.map(f => (
              <li key={f} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Link href="/auth/register">
            <Button className="w-full h-12 text-lg">Create Free Account</Button>
          </Link>
        </div>
      </section>
        
        </>
    )


}