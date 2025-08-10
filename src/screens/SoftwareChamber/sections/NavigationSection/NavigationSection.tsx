import { ArrowRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const NavigationSection = (): JSX.Element => {
  // Feature card data for mapping
  const featureCards = [
    {
      title: "Efficiency",
      icon: "/shape-12.svg",
      iconWrapper: { bg: "bg-[#2cceba]", custom: false },
      position: "top-0 left-0",
      height: "h-[404px]",
    },
    {
      title: "Adaptability",
      icon: "/icon-wrapper-1.svg",
      iconWrapper: { bg: "", custom: true },
      position: "top-14 left-[445px]",
      height: "h-[435px]",
    },
    {
      title: "Scalability",
      icon: "/icon-wrapper.svg",
      iconWrapper: { bg: "", custom: true },
      position: "top-0 left-[891px]",
      height: "h-[404px]",
    },
    {
      title: "Precision",
      icon: "/icon-wrapper-2.svg",
      iconWrapper: { bg: "", custom: true },
      position: "top-[71px] left-[1336px]",
      height: "h-[404px]",
    },
  ];

  return (
    <section className="relative flex flex-col w-full items-start justify-center gap-[53.33px] pt-0 pb-16 px-20 bg-white">
      <div className="flex flex-col w-full items-center gap-8">
        <div className="flex flex-col items-center justify-center gap-20 w-full">
          <h2 className="w-[1136px] mt-[-1.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-medium text-foundationgreyblackg-500 text-[93.3px] text-center tracking-[-4.67px] leading-[normal]">
            Why Choose Softwarechamber
          </h2>
        </div>

        <div className="flex flex-col w-[865.33px] items-center justify-center gap-[61.33px]">
          <p className="w-[866.67px] h-16 mt-[-1.33px] ml-[-0.67px] mr-[-0.67px] text-foundationgreyblackg-200 tracking-[0.24px] leading-[normal] [font-family:'Outfit',Helvetica] font-normal text-2xl text-center">
            Deliver personalized experiences to your customers with AI-powered
            recommendation engines and dynamic content generation.
          </p>

          <Button className="flex w-[273.33px] h-[74.67px] items-center justify-between pl-[21.33px] pr-4 py-8 rounded-[60.44px] overflow-hidden backdrop-blur-[8.89px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(8.89px)_brightness(100%)] bg-[linear-gradient(262deg,rgba(44,206,186,1)_0%,rgba(22,173,113,1)_100%)]">
            <span className="w-fit mt-[-11.44px] mb-[-7.89px] [font-family:'Outfit',Helvetica] text-2xl leading-[normal] font-semibold text-foundationgreyblackg-50 tracking-[0]">
              Let&apos;s Discuss
            </span>

            <div className="flex w-[53.33px] h-[53.33px] items-center justify-center gap-[14.22px] mt-[-21.33px] mb-[-21.33px] bg-foundationgreyblackg-50 rounded-[42.67px] overflow-hidden">
              <ArrowRightIcon className="w-[43.48px] h-[43.48px]" />
            </div>
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-start gap-[66.67px] w-full">
        <div className="relative w-full h-[490.67px]">
          {featureCards.map((card, index) => (
            <Card
              key={`feature-card-${index}`}
              className={`flex flex-col w-[424px] ${card.height} items-center gap-[13.33px] px-7 py-9 absolute ${card.position} bg-[#f3f3f3] rounded-[26.67px]`}
            >
              <CardContent className="flex flex-col w-[364px] items-start gap-[54.67px] p-0">
                <div className="flex flex-col items-start gap-8 w-full">
                  <div className="flex items-center justify-between w-full">
                    <h3 className="relative w-fit [font-family:'Bricolage_Grotesque',Helvetica] font-semibold text-foundationgreyblackg-500 text-[40.4px] tracking-[0] leading-[normal]">
                      {card.title}
                    </h3>

                    {card.iconWrapper.custom ? (
                      <img
                        className="relative w-[66.67px] h-[66.67px]"
                        alt={`${card.title} icon`}
                        src={card.icon}
                      />
                    ) : (
                      <div
                        className={`flex w-[66.67px] h-[66.67px] items-start gap-[10.42px] p-[18.75px] relative ${card.iconWrapper.bg} rounded-[66.67px]`}
                      >
                        <img
                          className="relative w-[29.17px] h-[29.17px]"
                          alt="Shape"
                          src={card.icon}
                        />
                      </div>
                    )}
                  </div>

                  <img
                    className="relative w-full h-px mb-[-0.33px]"
                    alt="Line"
                    src="/line-3.svg"
                  />
                </div>

                <p className="relative w-full [font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-200 text-[24.4px] tracking-[0] leading-9">
                  Software Chamber specializes in creating powerful, scalable,
                  and secure e-commerce solutions tailored to business needs.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <img
          className="absolute w-[135px] h-[133px] top-[203px] left-[1701px]"
          alt="Element elements icons"
          src="/4--elements---icons---containers---56px-border-1.svg"
        />
      </div>

      <img
        className="absolute w-[135px] h-[133px] top-[895px] left-[13px]"
        alt="Element elements icons"
        src="/4--elements---icons---containers---56px-border.svg"
      />
    </section>
  );
};
