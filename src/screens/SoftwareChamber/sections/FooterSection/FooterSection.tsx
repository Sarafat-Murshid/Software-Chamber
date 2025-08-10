import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const FooterSection = (): JSX.Element => {
  // Development process steps data
  const processSteps = [
    {
      name: "Code",
      number: "1",
      position: "top-[527px] left-0",
      bgUrl: "/ellipse-578-4.svg",
    },
    {
      name: "Build",
      number: "2",
      position: "top-[225px] left-[161px]",
      bgUrl: "/ellipse-578-3.svg",
    },
    {
      name: "Test",
      number: "3",
      position: "top-[57px] left-[435px]",
      bgUrl: "/ellipse-578-1.svg",
    },
    {
      name: "Release",
      number: "4",
      position: "top-0 left-[705px]",
      bgUrl: "/ellipse-578.svg",
    },
    {
      name: "Deploy",
      number: "5",
      position: "top-[95px] left-[1019px]",
      bgUrl: "/ellipse-578-5.svg",
    },
    {
      name: "Monitor",
      number: "6",
      position: "top-[289px] left-[1224px]",
      bgUrl: "/ellipse-578-2.svg",
    },
    {
      name: "Build",
      number: "7",
      position: "top-[527px] left-[1371px]",
      bgUrl: "/ellipse-578-6.svg",
    },
  ];

  return (
    <section className="relative w-full py-16 bg-[#090b0f]">
      <div className="relative">
        <img
          className="absolute w-[896px] h-[498px] top-0 left-0"
          alt="Background"
          src="/background.png"
        />

        <img
          className="absolute w-[896px] h-[498px] top-[49px] right-0"
          alt="Background"
          src="/background-1.png"
        />

        <div className="relative w-full">
          {/* Process diagram section */}
          <div className="relative mx-auto max-w-[1485px] mt-[720px]">
            <div className="relative">
              <div className="relative mx-auto w-[1101px] h-[1104px]">
                <div className="h-[1104px]">
                  <div className="relative w-[1560px] h-[1326px] top-[-229px] left-[-229px]">
                    <img
                      className="absolute w-[1560px] h-[709px] top-0 left-0"
                      alt="Planet"
                      src="/planet.png"
                    />

                    <div className="absolute w-[1097px] h-[1097px] top-[229px] left-[231px] bg-[#21c1ad99] rounded-[541.36px]" />
                  </div>
                </div>
              </div>

              <img
                className="absolute w-full max-w-[1430px] h-[715px] top-[121px] left-6"
                alt="Ellipse"
                src="/ellipse-577.svg"
              />

              {/* Map through process steps */}
              {processSteps.map((step, index) => (
                <div
                  key={`step-${index}`}
                  className={`absolute w-auto h-[146px] ${step.position}`}
                >
                  <div className="absolute top-0 left-0 bg-[linear-gradient(225deg,rgba(8,113,55,1)_0%,rgba(34,193,173,1)_46%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Outfit',Helvetica] font-normal text-transparent text-[53.3px] text-center tracking-[-1.07px] leading-[74.7px] whitespace-nowrap">
                    {step.name}
                  </div>

                  <div
                    className={`absolute w-[59px] h-[57px] top-[89px] ${
                      step.name === "Code"
                        ? "left-[33px]"
                        : step.name === "Test"
                          ? "left-[19px]"
                          : step.name === "Release"
                            ? "left-[60px]"
                            : step.name === "Deploy"
                              ? "left-[53px]"
                              : step.name === "Monitor"
                                ? "left-[63px]"
                                : "left-7"
                    }`}
                  >
                    <div
                      className={`relative w-[57px] h-[57px] bg-[url(${step.bgUrl})] bg-[100%_100%]`}
                    >
                      <div
                        className={`absolute top-3 ${step.number === "4" || step.number === "6" ? "left-[19px]" : "left-[21px]"} [font-family:'Outfit',Helvetica] font-medium text-foundationgreyblackg-50 text-[26.5px] text-center tracking-[-0.53px] leading-[37.1px] whitespace-nowrap`}
                      >
                        {step.number}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Header section */}
          <div className="absolute w-full top-[49px] left-0">
            <div className="flex flex-col items-center gap-[53.33px] mx-auto max-w-[1049px] pt-[111px]">
              <Badge className="inline-flex items-center justify-center gap-[10.67px] px-[18.67px] py-[13.33px] rounded-[40px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,1)_0%,rgba(44,206,186,1)_100%)]">
                <img
                  className="w-4 h-4"
                  alt="Star stroke"
                  src="/star-1--stroke-.svg"
                />
                <span className="[font-family:'Inter',Helvetica] font-light text-white text-[18.7px]">
                  Smarter Idea, instant soultions
                </span>
              </Badge>

              <div className="flex flex-col items-center gap-8 w-full">
                <h2 className="self-stretch [font-family:'Bricolage_Grotesque',Helvetica] font-normal text-[93.3px] text-center tracking-[-4.67px]">
                  <span className="font-medium text-[#e9e9e9] tracking-[-4.36px]">
                    Our Software <br />
                  </span>
                  <span className="font-medium text-[#a5a5a5] tracking-[-4.36px]">
                    Development Process
                  </span>
                </h2>

                <p className="max-w-[938.67px] text-foundationgreyblackg-100 [font-family:'Outfit',Helvetica] font-normal text-2xl text-center leading-9">
                  Deliver personalized experiences to your customers with
                  AI-powered recommendation engines and dynamic content
                  generation.
                </p>
              </div>

              <Button className="flex w-[273.33px] h-[74.67px] items-center justify-between pl-[21.33px] pr-4 py-8 rounded-[60.44px] overflow-hidden border-[none] backdrop-blur-[8.89px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(8.89px)_brightness(100%)] bg-[linear-gradient(219deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.78px] before:rounded-[60.44px] before:[background:linear-gradient(258deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                <span className="[font-family:'Outfit',Helvetica] font-medium text-foundationgreyblackg-50 text-2xl">
                  Contact Us
                </span>
                <div className="flex w-[53.33px] h-[53.33px] items-center justify-center bg-primarywhite rounded-[42.67px] overflow-hidden">
                  <img
                    className="w-[21.33px] h-[21.33px]"
                    alt="Huge icon arrows"
                    src="/huge-icon-arrows-outline-out-01.svg"
                  />
                </div>
              </Button>
            </div>

            {/* Background glows */}
            <div className="w-[792px] h-[359px] top-0 right-0 rounded-[396px/179.33px] opacity-30 absolute bg-[#21c1ad] blur-[225.19px]" />
            <div className="w-[792px] h-[359px] top-0 left-0 rounded-[396px/179.33px] opacity-30 absolute bg-[#21c1ad] blur-[225.19px]" />
          </div>
        </div>
      </div>
    </section>
  );
};
