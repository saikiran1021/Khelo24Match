import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { heroData } from "@/lib/data";

export function HeroSection() {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-0">
        <CardContent className="p-0">
          <div className="relative text-white p-6 md:p-8">
            <div className="absolute inset-0">
              <Image
                src={heroData.heroBanner.src}
                alt={heroData.heroBanner.hint}
                data-ai-hint={heroData.heroBanner.hint}
                fill
                className="object-cover opacity-30"
              />
               <div className="absolute inset-0 bg-black/40" />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-shrink-0">
                <Image
                  src={heroData.vivoLogo.src}
                  alt="Vivo Gaming"
                  data-ai-hint={heroData.vivoLogo.hint}
                  width={150}
                  height={50}
                  className="filter brightness-0 invert"
                />
              </div>
              <div className="flex-grow text-center md:text-left">
                <h2 className="text-2xl md:text-4xl font-bold text-accent">
                  THE $20K LIVE TABLE CARNIVAL
                </h2>
                <p className="text-lg font-medium">YOUR WEEKEND JUST GOT BETTER</p>
                <p className="text-sm text-gray-300 mt-1">
                  28 NOV 05:30 AM - 1 DEC 05:29 AM
                </p>
              </div>
              <div className="text-center">
                <p className="font-bold">1st: $6000 | 2nd: $3200</p>
                <Button className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-bold">
                  JOIN VIVO'S $20K LIVE EVENT!
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <PromotionCard 
          image={heroData.welcomeBonus} 
          title="Welcome Bonus" 
          description="100% on first deposit!" 
        />
        <PromotionCard 
          image={heroData.affiliatePartnership} 
          title="Affiliate Partnership" 
          description="Explore to earn money via referrals!" 
        />
        <PromotionCard 
          image={heroData.referralBonus} 
          title="Referral Bonus" 
          description="Invite friends for ₹300 each!" 
        />
      </div>
    </div>
  );
}

function PromotionCard({ image, title, description }: { image: {src: string, hint: string}, title: string, description: string}) {
  return (
    <Card className="relative overflow-hidden group border-2 border-gray-800 hover:border-accent transition-all duration-300">
      <Image
        src={image.src}
        alt={title}
        data-ai-hint={image.hint}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105 opacity-30"
      />
      <div className="relative p-4 bg-black/50">
        <h3 className="font-bold text-white">{title}</h3>
        <p className="text-sm text-gray-300">{description}</p>
      </div>
    </Card>
  )
}
