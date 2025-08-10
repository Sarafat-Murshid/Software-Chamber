import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-40 px-20 py-40 relative bg-[#090b0f]">
      <div className="inline-flex flex-col items-center gap-[53.33px] relative">
        <Badge className="inline-flex items-center justify-center gap-[10.67px] px-[18.67px] py-[13.33px] rounded-[40px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,1)_0%,rgba(44,206,186,1)_100%)]">
          <img
            className="w-4 h-4"
            alt="Star stroke"
            src="/star-1--stroke-.svg"
          />
          <span className="w-fit mt-[-0.67px] [font-family:'Inter',Helvetica] font-light text-white text-[18.7px] tracking-[0] leading-[normal]">
            Smarter Idea, instant soultions
          </span>
        </Badge>

        <h2 className="max-w-[1424px] [font-family:'Bricolage_Grotesque',Helvetica] font-normal text-foundationgreyblackg-50 text-[93.3px] text-center tracking-[-4.67px] leading-[normal]">
          <span className="font-medium text-[#e9e9e9] tracking-[-4.36px]">
            Don&apos;t just take our word for it. Hear what{" "}
          </span>
          <span className="font-medium text-[#a5a5a5] tracking-[-4.36px]">
            our clients say{" "}
          </span>
        </h2>
      </div>

      {/* Decorative background glows */}
      <div className="w-[792px] h-[359px] top-4 left-[-148px] rounded-[396px/179.33px] opacity-20 absolute bg-[#21c1ad] blur-[225.19px]" />
      <div className="w-[792px] h-[359px] top-[975px] left-[1435px] rounded-[396px/179.33px] opacity-20 absolute bg-[#21c1ad] blur-[225.19px]" />

      <Card className="w-[1672px] h-[453.33px] bg-[#090b0f] rounded-[26.67px] shadow-[0px_21.33px_48px_#2cceba26]">
        <CardContent className="flex flex-col items-center justify-center gap-[13.33px] px-[61.33px] py-9 h-full">
          <div className="inline-flex flex-col items-start gap-[77.33px] relative">
            <blockquote className="w-[1217.33px] mt-[-1.33px] [font-family:'Outfit',Helvetica] font-medium text-foundationgreyblackg-50 text-[40px] tracking-[-1.20px] leading-[52px]">
              &#34;Sed sit varius neque turpis enim ut metus consectetur. Tortor
              urna risus phasellus nec. In facilisis pulvinar sagittis odio nibh
              condimentum aliquet commodo.&#34;
            </blockquote>

            <div className="relative w-[1386.67px] h-[81.33px]">
              <div className="absolute w-[314px] h-[81px] top-0 left-0 flex items-center">
                <Avatar className="w-[81px] h-[81px]">
                  <AvatarImage src="/base.png" alt="Alex Larkins" />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <div className="ml-[33px]">
                  <div className="[font-family:'Bricolage_Grotesque',Helvetica] font-medium text-foundationgreyblackg-50 text-[28px] tracking-[-0.56px] leading-[36.4px] whitespace-nowrap">
                    Alex Larkins
                  </div>
                  <div className="[font-family:'Outfit',Helvetica] font-medium text-foundationgreyblackg-75 text-[21.3px] tracking-[-0.43px] leading-[29.9px] whitespace-nowrap">
                    Art director at Airbnb
                  </div>
                </div>
              </div>

              <img
                className="absolute w-[219px] h-[29px] top-7 left-[1168px]"
                alt="Logo"
                src="/logo-2.png"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
