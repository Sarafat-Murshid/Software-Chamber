import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";

export const HeroSection = (): JSX.Element => {
  // Company data for the cards
  const companies = [
    {
      name: "Spotify",
      position: "top-0 left-28",
      iconSrc: "/spotify.svg",
      iconPosition: "top-[25px] left-[25px]",
      iconSize: "w-[35px] h-[35px]",
    },
    {
      name: "TalentQl",
      position: "top-0 left-[calc(28rem+5rem)]",
      iconSrc: "/group-42665.png",
      iconPosition: "top-6 left-6",
      iconSize: "w-9 h-9",
    },
    {
      name: "DropBox",
      position: "top-[140px] left-0",
      iconSrc: "/combined-shape.svg",
      iconPosition: "top-[27px] left-6",
      iconSize: "w-[39px] h-[33px]",
      isBackgroundImage: true,
    },
    {
      name: "Fliqpay",
      position: "top-[140px] left-[calc(0rem+5rem+291.33px)]",
      iconSrc: "/vector-12.svg",
      iconPosition: "top-[23px] left-[27px]",
      iconSize: "w-[31px] h-[41px]",
    },
    {
      name: "Slack",
      position: "top-[280px] left-[141px]",
      iconSrc: "/bitmap.png",
      iconPosition: "top-[25px] left-6",
      iconSize: "w-[37px] h-[34px]",
    },
  ];

  return (
    <section className="flex flex-col w-full items-center relative bg-[#090b0f]">
      {/* Top section with heading and company logos */}
      <div className="flex flex-col items-start gap-[106.67px] pt-20 pb-40 px-20 relative self-stretch w-full flex-[0_0_auto] bg-[#090b0f]">
        <div className="flex flex-col h-[434.67px] items-start justify-center gap-12 relative self-stretch w-full">
          {/* Glow effect */}
          <div className="w-[539px] h-[244px] top-24 left-[145px] rounded-[269.33px/122px] opacity-40 absolute bg-[#21c1ad] blur-[225.19px]" />

          {/* Main heading */}
          <h1 className="relative w-[925.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-normal text-foundationgreyblackg-50 text-[93.3px] tracking-[-2.80px] leading-[normal]">
            <span className="font-medium text-[#e9e9e9] tracking-[-2.61px]">
              Our Stack Powers of the{" "}
            </span>
            <span className="font-medium text-[#a5a5a5] tracking-[-2.61px]">
              World&apos;s
            </span>
            <span className="font-medium text-[#e9e9e9] tracking-[-2.61px]">
              {" "}
              Most{" "}
            </span>
            <span className="font-medium text-[#a5a5a5] tracking-[-2.61px]">
              Beloved Companies
            </span>
          </h1>
        </div>

        {/* Company logos section */}
        <div className="flex w-[711px] items-center justify-around gap-[312px] absolute top-[97px] left-[1129px]">
          <div className="relative w-[710.67px] h-[400px]">
            {companies.map((company, index) => (
              <div
                key={index}
                className={`relative w-[291.33px] h-[120px] ${company.position}`}
              >
                <div className="relative w-[289px] h-[120px] rounded-[104px] bg-[linear-gradient(180deg,rgba(44,206,186,1)_0%,rgba(44,206,186,0.05)_100%)]">
                  <div className="absolute w-[84px] h-[84px] top-[17px] left-[27px] bg-foundationgreyblackg-50 rounded-[42px] shadow-[0px_13.33px_41.33px_#0000001a]">
                    {company.isBackgroundImage ? (
                      <div
                        className={`relative ${company.iconSize} ${company.iconPosition} bg-[url(${company.iconSrc})] bg-[100%_100%]`}
                      />
                    ) : (
                      <img
                        className={`absolute ${company.iconSize} ${company.iconPosition}`}
                        alt={company.name}
                        src={company.iconSrc}
                      />
                    )}
                  </div>
                  <div className="absolute top-[43px] left-[137px] [font-family:'Outfit',Helvetica] font-medium text-foundationgreyblackg-50 text-2xl tracking-[-0.48px] leading-[33.6px] whitespace-nowrap">
                    {company.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom section with call to action */}
      <Card className="flex flex-col w-[1856px] h-[901.33px] items-center justify-center gap-[108.09px] pt-[64.09px] pb-[82.11px] px-[90.07px] relative rounded-[45.04px] overflow-hidden border-[none] backdrop-blur-[56.3px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(56.3px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(211,135,255,0)_0%,rgba(211,135,255,0.05)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[2.25px] before:rounded-[45.04px] before:[background:linear-gradient(180deg,rgba(34,193,173,0.6)_0%,rgba(211,135,255,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
        {/* Glow effects */}
        <div className="absolute w-[1496px] h-[450px] top-[-60px] left-[180px] bg-[#21c1ad] rounded-[747.85px/225.19px] blur-[225.19px] opacity-20" />
        <div className="absolute w-[1496px] h-[450px] top-[-60px] left-[180px] bg-[#21c1ad] rounded-[747.85px/225.19px] blur-[225.19px] opacity-20" />
        <div className="w-[1496px] h-[450px] top-[815px] left-[1088px] rounded-[747.85px/225.19px] opacity-20 absolute bg-[#21c1ad] blur-[225.19px]" />

        {/* Background elements */}
        <img
          className="absolute w-[133px] h-[133px] top-[-5747px] left-[2921px]"
          alt="Frame"
          src="/frame-5.svg"
        />
        <img
          className="absolute w-[973px] h-[1124px] top-[98px] left-[1199px]"
          alt="Rectangle"
          src="/rectangle-240648289.svg"
        />
        <img
          className="absolute w-[1124px] h-[973px] top-[292px] left-[-433px]"
          alt="Rectangle"
          src="/rectangle-240648290.svg"
        />
        <img
          className="absolute w-px h-px top-[-5747px] left-[2921px]"
          alt="Union"
        />

        {/* Badge */}
        <Badge className="inline-flex items-center justify-center gap-[10.67px] px-[18.67px] py-[13.33px] relative flex-[0_0_auto] mt-[-0.31px] rounded-[40px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,1)_0%,rgba(44,206,186,1)_100%)]">
          <img
            className="relative w-4 h-4"
            alt="Star stroke"
            src="/star-1--stroke-.svg"
          />
          <span className="relative w-fit mt-[-0.67px] [font-family:'Inter',Helvetica] font-light text-white text-[18.7px] tracking-[0] leading-[normal]">
            Smarter Idea, instant soultions
          </span>
        </Badge>

        {/* Content container */}
        <div className="inline-flex flex-col items-center gap-[45.33px] relative flex-[0_0_auto] mb-[-0.31px]">
          <img
            className="relative flex-[0_0_auto]"
            alt="Logo icon wrapper"
            src="/logo-icon-wrapper.svg"
          />

          <div className="inline-flex flex-col items-center gap-[108px] relative flex-[0_0_auto]">
            {/* Secondary heading */}
            <h2 className="relative w-[1581.33px] mt-[-1.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-normal text-foundationgreyblackg-50 text-[93.3px] text-center tracking-[-3.73px] leading-[121.3px]">
              <span className="font-medium text-[#e9e9e9] tracking-[-3.48px]">
                Uncover the Design and Development Projects{" "}
              </span>
              <span className="font-medium text-[#a5a5a5] tracking-[-3.48px]">
                That Set Us Apart
              </span>
            </h2>

            {/* Contact button */}
            <Button className="flex w-[273.33px] h-[74.67px] items-center justify-between pl-[21.33px] pr-4 py-8 relative rounded-[60.44px] overflow-hidden border-[none] backdrop-blur-[8.89px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(8.89px)_brightness(100%)] bg-[linear-gradient(219deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.78px] before:rounded-[60.44px] before:[background:linear-gradient(258deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
              <span className="relative w-fit mt-[-11.44px] mb-[-7.89px] [font-family:'Outfit',Helvetica] font-medium text-foundationgreyblackg-50 text-2xl tracking-[0] leading-[normal]">
                Contact Us
              </span>
              <div className="flex w-[53.33px] h-[53.33px] items-center justify-center gap-[14.22px] relative mt-[-21.33px] mb-[-21.33px] bg-foundationgreyblackg-50 rounded-[42.67px] overflow-hidden">
                <img
                  className="relative w-[21.33px] h-[21.33px]"
                  alt="Huge icon arrows"
                  src="/huge-icon-arrows-outline-out-01.svg"
                />
              </div>
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
};
