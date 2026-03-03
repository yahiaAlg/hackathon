import React, { useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/Components/ui/card";

// New partner/affiliate logo assets
import incubateur from "@/assets/incubateur.png";
import logoHak from "@/assets/LOGO HAK.png";
import odej from "@/assets/Odej.png";
import university from "@/assets/university.png";
import urfa from "@/assets/URFA.png";

type Technology = {
  name: string;
  icon: string;
};

const partnerLogos: Technology[] = [
  { name: "حاضنة فرحات عباس", icon: incubateur },
  { name: "هاكثون الهندسة العكسية", icon: logoHak },
  { name: "ODEJ", icon: odej },
  { name: "جامعة سطيف 1", icon: university },
  { name: "URFA", icon: urfa },
];

const TechMarquee: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marqueeContainer = marqueeRef.current;
    if (!marqueeContainer) return;

    const marqueeContent = marqueeContainer.querySelector('.marquee-content') as HTMLDivElement;
    const marqueeWidth = marqueeContent.offsetWidth / 2;

    const animate = () => {
      let currentPosition = parseFloat(
        marqueeContent.style.transform?.replace('translateX(', '').replace('px)', '') || '0'
      );

      if (Math.abs(currentPosition) >= marqueeWidth) {
        marqueeContent.style.transform = 'translateX(0px)';
      } else {
        marqueeContent.style.transform = `translateX(${currentPosition - 0.6}px)`;
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  // Duplicate to create a seamless loop
  const duplicatedLogos = [...partnerLogos, ...partnerLogos];

  return (
    <section className="py-10 flex flex-col items-center justify-center my-10 overflow-hidden">
      <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] text-center my-10">
        من تنظيم
      </h2>

      <div ref={marqueeRef} className="w-full overflow-hidden relative">
        <div
          className="marquee-content flex"
          style={{
            width: 'fit-content',
            transform: 'translateX(0px)',
            display: 'inline-flex',
          }}
        >
          {duplicatedLogos.map((logo: Technology, index: number) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex-shrink-0 mx-2 w-[250px]"
            >
              <Card className="border-purple-500 bg-tertiary backdrop-blur-md hover:bg-slate-500 transition-colors">
                <CardHeader />
                <CardContent className="flex justify-center items-center">
                  <img src={logo.icon} alt={logo.name} />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
