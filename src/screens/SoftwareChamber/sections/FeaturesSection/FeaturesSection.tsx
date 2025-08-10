import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

export const FeaturesSection = (): JSX.Element => {
  // Social media links data
  const socialMediaLinks = [
    { name: "Instagram", icon: "/frame-6.svg" },
    { name: "Twitter", icon: "/frame-6.svg" },
    { name: "Tiktok", icon: "/frame-6.svg" },
    { name: "Facebook", icon: "/frame-6.svg" },
    { name: "Linkedin", icon: "/frame-6.svg" },
    { name: "Youtube", icon: "/frame-6.svg" },
  ];

  // Group social media links into rows
  const firstRowLinks = socialMediaLinks.slice(0, 3);
  const secondRowLinks = socialMediaLinks.slice(3);

  return (
    <section className="flex flex-col w-full items-center gap-[156px] py-[42.67px] px-0 relative bg-[#090b0f]">
      <div className="flex flex-col items-center relative w-full">
        <h2 className="w-full text-center [font-family:'Bricolage_Grotesque',Helvetica] text-[133.3px] leading-[400px] font-semibold text-foundationgreyblackg-50 tracking-[0]">
          LET&apos;S TALK
        </h2>

        {/* Decorative blur effects */}
        <div className="w-[792px] h-[359px] top-0 right-0 rounded-[396px/179.33px] opacity-20 absolute bg-[#21c1ad] blur-[225.19px]" />
        <div className="w-[792px] h-[359px] top-[608px] left-0 rounded-[396px/179.33px] opacity-20 absolute bg-[#21c1ad] blur-[225.19px]" />

        <div className="flex items-start justify-between w-full gap-8 relative">
          <div className="flex items-start gap-[248px] relative">
            <Card className="bg-transparent border-none">
              <CardContent className="flex flex-col w-[521.33px] items-start gap-16 p-0">
                <p className="mt-[-1.33px] [font-family:'Outfit',Helvetica] font-normal text-foundation-whitew400 text-[29.3px] tracking-[0] leading-[29.7px]">
                  A new era of energy, elegance, and elite competition begins
                  here. Where passion meets performance on the court like never
                  before.
                </p>

                <div className="flex flex-col w-full items-start gap-8">
                  <h3 className="mt-[-1.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-foundationgreyblackg-50 text-[32px] tracking-[0] leading-normal">
                    Social media
                  </h3>

                  <div className="flex flex-col items-start gap-4 w-full">
                    <div className="flex items-center gap-[53.33px]">
                      {firstRowLinks.map((link, index) => (
                        <div
                          key={`social-link-${index}`}
                          className="flex items-center gap-[6.67px] cursor-pointer"
                        >
                          <span className="mt-[-1.33px] [font-family:'Outfit',Helvetica] font-medium text-foundation-whitew400 text-[26.7px] tracking-[0] leading-normal">
                            {link.name}
                          </span>
                          <img
                            className="w-[21.33px] h-[21.33px]"
                            alt="External link"
                            src={link.icon}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-[53.33px] w-full">
                      {secondRowLinks.map((link, index) => (
                        <div
                          key={`social-link-${index + 3}`}
                          className="flex items-center gap-[6.67px] cursor-pointer"
                        >
                          <span className="mt-[-1.33px] [font-family:'Outfit',Helvetica] font-medium text-foundation-whitew400 text-[26.7px] tracking-[0] leading-normal">
                            {link.name}
                          </span>
                          <img
                            className="w-[21.33px] h-[21.33px]"
                            alt="External link"
                            src={link.icon}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-transparent border-none">
              <CardContent className="flex flex-col w-[301.33px] items-start gap-[53.33px] p-0">
                <div className="flex flex-col items-start gap-[21.33px] w-full">
                  <h3 className="mt-[-1.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-foundationgreyblackg-50 text-[32px] tracking-[0] leading-normal whitespace-nowrap">
                    ADDRESS
                  </h3>
                  <p className="h-[74.67px] font-light text-[29.3px] [font-family:'Outfit',Helvetica] text-foundation-whitew400 tracking-[0] leading-normal">
                    1901 thornridge Cir, <br />
                    Shiloh, Hawaii 81063
                  </p>
                </div>

                <div className="flex flex-col items-start gap-[21.33px] w-full">
                  <h3 className="mt-[-1.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-foundationgreyblackg-50 text-[32px] tracking-[0] leading-normal">
                    PHONE
                  </h3>
                  <p className="[font-family:'Outfit',Helvetica] font-light text-foundation-whitew400 text-[29.3px] tracking-[0] leading-normal">
                    [+1] 872-298-3989
                  </p>
                </div>

                <div className="flex flex-col items-start gap-[21.33px] w-full">
                  <h3 className="mt-[-1.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-foundationgreyblackg-50 text-[32px] tracking-[0] leading-normal">
                    EMAIL
                  </h3>
                  <p className="[font-family:'Outfit',Helvetica] font-light text-foundation-whitew400 text-[29.3px] tracking-[0] leading-normal">
                    hello@tranzit. com
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <img
            className="w-[325.33px] h-[437.33px] object-cover"
            alt="Rectangle"
            src="/rectangle-22852.svg"
          />
        </div>
      </div>

      <footer className="flex flex-col w-full max-w-[1720px] items-start gap-[29.33px]">
        <Separator className="w-full h-[8.92px]" />

        <div className="flex items-center justify-between w-full">
          <p className="font-normal text-2xl [font-family:'Outfit',Helvetica] text-foundation-whitew400 tracking-[0] leading-normal">
            2024 Software Chamber All Right Reserved
          </p>

          <div className="flex items-center gap-[109.33px]">
            <span className="mt-[-1.33px] [font-family:'Outfit',Helvetica] font-medium text-foundation-whitew400 text-[21.3px] tracking-[0] leading-normal cursor-pointer">
              Privacy Policy
            </span>
            <span className="mt-[-1.33px] [font-family:'Outfit',Helvetica] font-medium text-foundation-whitew400 text-[21.3px] tracking-[0] leading-normal cursor-pointer">
              Terms &amp; Conditions
            </span>
          </div>
        </div>
      </footer>
    </section>
  );
};
