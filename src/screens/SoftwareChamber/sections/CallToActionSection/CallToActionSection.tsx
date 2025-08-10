import { ArrowUpRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const CallToActionSection = (): JSX.Element => {
  // Service cards data
  const serviceCards = [
    {
      icon: "/frame.svg",
      title: "Website Devolopement",
      position: "top-[101px] left-0",
      vectorImg: "/vector-176-1.svg",
      vectorPosition: "top-[26px] left-[279px]",
      vectorSize: "w-[100px] h-[121px]",
    },
    {
      icon: "/frame-3.svg",
      title: "Mobile App Devolopment",
      position: "top-[487px] left-[21px]",
      vectorImg: "/vector-177.svg",
      vectorPosition: "top-0 left-72",
      vectorSize: "w-[70px] h-[91px]",
    },
    {
      icon: "/frame.svg",
      title: "Ui/ux Engineering",
      position: "top-[87px] left-[1598px]",
      vectorImg: "/vector-176.svg",
      vectorPosition: "top-[33px] left-0",
      vectorSize: "w-[137px] h-[121px]",
    },
    {
      icon: "/frame.svg",
      title: "Software Services",
      position: "top-[389px] left-[1581px]",
      vectorImg: "/vector-177-1.svg",
      vectorPosition: "top-0 left-0",
      vectorSize: "w-[120px] h-[89px]",
    },
  ];

  // Software solution cards data
  const solutionCards = [
    {
      title: "Software Service Solutions",
      description: "Plan, track, and manage projects with precision tools.",
      image: "/frame-427321537-1.svg",
      position: "top-0 left-0",
    },
    {
      title: "Software Service Solutions",
      description: "Plan, track, and manage projects with precision tools.",
      image: "/frame-427321537.svg",
      position: "top-16 left-[21px]",
    },
    {
      title: "Our Professional Trainig Platform",
      description: "Stream and broadcast videos in crystal-clear quality.",
      image: "/lines.svg",
      position: "top-[117px] left-14",
    },
  ];

  return (
    <section className="relative w-full bg-[#090b0f] py-5 overflow-hidden">
      <div className="relative mx-auto max-w-[1920px]">
        {/* Background images */}
        <img
          className="absolute w-[1593px] h-[941px] top-[111px] left-1/2 -translate-x-1/2"
          alt="Frame"
          src="/frame-2147226933.png"
        />
        <img
          className="absolute w-[1576px] h-[621px] top-[271px] left-1/2 -translate-x-1/2"
          alt="Vector"
          src="/vector.png"
        />
        <img
          className="absolute w-[714px] h-[826px] top-0 right-0"
          alt="Group"
          src="/group-1171274804.png"
        />
        <img
          className="absolute w-[643px] h-[826px] top-0 left-0"
          alt="Group"
          src="/group-1171274805.png"
        />

        {/* Header */}
        <div className="flex w-full max-w-[1760px] items-center justify-between mx-auto pt-10 px-4 relative z-10">
          <img
            className="w-[215.11px]"
            alt="Logo"
            src="/frame-2147226406.png"
          />

          <div className="flex items-center gap-[26.67px]">
            <Button
              className="flex items-center justify-center gap-[7.11px] px-[17.78px] py-[14.22px] rounded-[60.44px] border-none backdrop-blur-[8.89px] bg-[linear-gradient(219deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.78px] before:rounded-[60.44px] before:[background:linear-gradient(258deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]"
              variant="ghost"
            >
              <span className="font-medium text-white text-[24.9px]">
                Contact Us
              </span>
              <div className="flex w-[42.67px] h-[42.67px] items-center justify-center bg-primarywhite rounded-[42.67px]">
                <ArrowUpRightIcon className="w-[21.33px] h-[21.33px] text-black" />
              </div>
            </Button>

            <Button
              className="flex w-[70.67px] h-[70.67px] items-center justify-center rounded-[133.33px] border-none backdrop-blur-[8.89px] bg-[linear-gradient(219deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.78px] before:rounded-[133.33px] before:[background:linear-gradient(258deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]"
              variant="ghost"
            >
              <div className="relative w-[49.33px] h-[49.33px] rounded-[66.67px] overflow-hidden">
                <div className="relative w-6 h-5 top-[15px] left-[13px] bg-[url(/combo-shape.svg)] bg-[100%_100%]" />
              </div>
            </Button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col w-full max-w-[1713px] items-center gap-[30.67px] mx-auto mt-[223px] relative z-10">
          <div className="inline-flex items-center justify-center gap-[10.67px] px-[18.67px] py-[13.33px] rounded-[40px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,1)_0%,rgba(44,206,186,1)_100%)]">
            <img
              className="w-4 h-4"
              alt="Star stroke"
              src="/star-1--stroke-.svg"
            />
            <p className="font-light text-white text-[18.7px]">
              Smarter Idea, instant soultions
            </p>
          </div>

          <div className="relative w-full h-[424px]">
            <h1 className="w-full -top-px left-0 bg-[linear-gradient(180deg,rgba(0,255,224,1)_0%,rgba(255,255,255,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-medium text-transparent text-9xl text-center tracking-[-1.28px] leading-[140.8px]">
              We are your
              Software&nbsp;&nbsp;Devolopment&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Team{" "}
              <br />
              in The Cloud
            </h1>

            <div className="inline-flex items-center gap-[12.9px] absolute top-[164px] left-[988px]">
              <div className="relative w-[90.3px] h-[90.3px] rounded-[12.9px] overflow-hidden border-none shadow-[0px_87.61px_65.71px_-43.8px_#00000066,inset_0px_0px_21.9px_#00ffde] backdrop-blur-[16.43px] bg-[linear-gradient(0deg,rgba(18,18,18,0.3)_0%,rgba(18,18,18,0.3)_100%),linear-gradient(0deg,rgba(248,248,248,0.01)_0%,rgba(248,248,248,0.01)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.61px] before:rounded-[12.9px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                <img
                  className="absolute w-[61px] h-[61px] top-[15px] left-[15px]"
                  alt="Software license"
                  src="/software-license.svg"
                />
              </div>

              <div className="relative w-[90.3px] h-[90.3px] rounded-[12.9px] overflow-hidden border-none shadow-[inset_0px_0px_21.9px_#00ffde] bg-[linear-gradient(0deg,rgba(18,18,18,0.3)_0%,rgba(18,18,18,0.3)_100%),linear-gradient(0deg,rgba(248,248,248,0.01)_0%,rgba(248,248,248,0.01)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.61px] before:rounded-[12.9px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                <img
                  className="absolute w-[61px] h-[61px] top-[15px] left-[15px]"
                  alt="User id verification"
                  src="/user-id-verification.svg"
                />
              </div>
            </div>
          </div>

          <Button className="flex w-[273.33px] h-[74.67px] items-center justify-between pl-[21.33px] pr-4 py-8 rounded-[60.44px] border-none backdrop-blur-[8.89px] bg-[linear-gradient(219deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.78px] before:rounded-[60.44px] before:[background:linear-gradient(258deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
            <span className="font-medium text-foundationgreyblackg-50 text-2xl">
              Contact Us
            </span>
            <div className="flex w-[53.33px] h-[53.33px] items-center justify-center bg-primarywhite rounded-[42.67px]">
              <img
                className="w-[21.33px] h-[21.33px]"
                alt="Arrow icon"
                src="/huge-icon-arrows-outline-out-01-1.svg"
              />
            </div>
          </Button>
        </div>

        {/* Service Cards */}
        <div className="absolute w-full max-w-[1834px] mx-auto left-1/2 -translate-x-1/2 top-[938px]">
          <div className="relative w-full h-[665px]">
            {/* Service cards */}
            {serviceCards.map((card, index) => (
              <div
                key={`service-card-${index}`}
                className={`absolute ${card.position}`}
              >
                <div className="inline-flex items-center justify-center gap-[7.11px] px-[17.78px] py-[14.22px] rounded-[10.67px] border-none backdrop-blur-[8.89px] bg-[linear-gradient(219deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[1.78px] before:rounded-[10.67px] before:[background:linear-gradient(258deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0.1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                  <img className="w-8 h-8" alt="Icon" src={card.icon} />
                  <div className="font-normal text-white text-[18.7px] text-center">
                    {card.title}
                  </div>
                </div>
                <img
                  className={`absolute ${card.vectorPosition} ${card.vectorSize}`}
                  alt="Vector"
                  src={card.vectorImg}
                />
              </div>
            ))}

            {/* Solution Cards */}
            <div className="absolute w-[1083px] h-[665px] top-0 left-[379px]">
              <div className="relative h-[665px]">
                {solutionCards.map((card, index) => (
                  <Card
                    key={`solution-card-${index}`}
                    className={`absolute ${card.position} ${index === 0 ? "w-[1083px]" : index === 1 ? "w-[1040px]" : "w-[971px]"} h-[548px] rounded-[56.89px] overflow-hidden border-none shadow-[inset_3.56px_7.11px_28.44px_#f8f8f80f] backdrop-blur-[88.89px] bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(125,253,227,0.04)_100%)] before:content-[''] before:absolute before:inset-0 before:p-[2.67px] before:rounded-[56.89px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.02)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]`}
                  >
                    <CardContent className="p-0">
                      {/* Left side - visualization */}
                      <div className="absolute w-[569px] h-[491px] top-[29px] left-9 rounded-[28.44px] overflow-hidden border-none before:content-[''] before:absolute before:inset-0 before:p-[2.67px] before:rounded-[28.44px] before:[background:linear-gradient(180deg,rgba(248,248,248,0.1)_0%,rgba(248,248,248,0)_75%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                        <div className="absolute w-[643px] h-[430px] top-[100px] left-0">
                          <img
                            className="absolute w-[569px] h-[391px] top-0 left-0"
                            alt="Frame"
                            src={card.image}
                          />

                          {/* Additional visualization elements */}
                          <div className="absolute w-[607px] h-[391px] top-[39px] left-9">
                            {/* Software options */}
                            <div className="absolute w-[344px] h-[71px] top-3.5 left-[201px] bg-[#f8f8f803] rounded-[17.78px] border-none overflow-hidden shadow-[inset_3.56px_7.11px_28.44px_#f8f8f80f] backdrop-blur-[88.89px] before:content-[''] before:absolute before:inset-0 before:p-[2.67px] before:rounded-[17.78px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                              <div className="flex flex-col w-[155px] h-[57px] items-start justify-center px-[21.33px] py-0 relative top-[7px] left-[7px] bg-[#ffffff0d] rounded-[14.22px] overflow-hidden border-none shadow-[inset_3.56px_7.11px_28.44px_#f8f8f80f] backdrop-blur-[88.89px] before:content-[''] before:absolute before:inset-0 before:p-[2.67px] before:rounded-[14.22px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                                <div className="relative w-fit opacity-50 font-semibold text-[#f8f8f8b2] text-[17.8px] tracking-[0] leading-[28.4px] whitespace-nowrap">
                                  Mobile app
                                </div>
                              </div>
                            </div>

                            <div className="absolute w-[323px] h-[71px] top-[107px] left-0 bg-[#ffffff0d] rounded-[17.78px] border-[2.67px] border-solid border-[#f8f8f866] overflow-hidden shadow-[inset_3.56px_7.11px_28.44px_#f8f8f80f] backdrop-blur-[88.89px]">
                              <div className="flex flex-col w-[123px] h-[57px] items-center justify-center px-[21.33px] py-0 relative top-[7px] left-[7px] bg-[#ffffff0d] rounded-[14.22px] border-none overflow-hidden shadow-[inset_3.56px_7.11px_28.44px_#f8f8f80f] backdrop-blur-[88.89px] before:content-[''] before:absolute before:inset-0 before:p-[2.67px] before:rounded-[14.22px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                                <div className="w-fit ml-[-8.50px] mr-[-8.50px] font-semibold text-[21.3px] leading-[28.4px] whitespace-nowrap relative text-[#f8f8f8f2] tracking-[0]">
                                  Software
                                </div>
                              </div>
                            </div>

                            <div className="absolute w-[323px] h-[71px] top-[213px] left-44 bg-[#f8f8f803] rounded-[17.78px] border-none overflow-hidden shadow-[inset_3.56px_7.11px_28.44px_#f8f8f80f] backdrop-blur-[88.89px] before:content-[''] before:absolute before:inset-0 before:p-[2.67px] before:rounded-[17.78px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                              <div className="flex flex-col w-[167px] h-[57px] items-start justify-center px-[21.33px] py-0 relative top-[7px] left-[7px] bg-[#ffffff0d] rounded-[14.22px] border-none overflow-hidden shadow-[inset_3.56px_7.11px_28.44px_#f8f8f80f] backdrop-blur-[88.89px] before:content-[''] before:absolute before:inset-0 before:p-[2.67px] before:rounded-[14.22px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                                <div className="relative w-fit opacity-50 font-semibold text-[#f8f8f8b2] text-[21.3px] tracking-[0] leading-[28.4px] whitespace-nowrap">
                                  Website
                                </div>
                              </div>
                            </div>

                            {index === 2 && (
                              <div className="absolute w-[220px] h-[220px] top-[263px] left-[281px]">
                                <div className="relative w-[434px] h-[306px] top-[-43px] left-[-107px] bg-[#ffffff0d] rounded-[24.65px] overflow-hidden border-none shadow-[0px_78.87px_59.15px_-39.43px_#00000066,inset_0px_0px_19.72px_#f8f8f840] backdrop-blur-[14.79px] before:content-[''] before:absolute before:inset-0 before:p-[3.7px] before:rounded-[24.65px] before:[background:linear-gradient(71deg,rgba(248,248,248,0.1)_0%,rgba(248,248,248,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                                  <div className="relative w-[434px] h-[306px] bg-[url(/image-18.png)] bg-cover bg-[50%_50%]">
                                    <div className="flex flex-col w-[148px] h-[148px] items-start gap-[19.72px] p-[9.86px] absolute top-[79px] left-[143px] border-[3.7px] border-solid border-[#f8f8f866] rounded-[147.88px] overflow-hidden shadow-[0px_78.87px_59.15px_-39.43px_#00000066,inset_0px_0px_19.72px_#f8f8f840]">
                                      <div className="relative flex-1 self-stretch w-full grow border-none backdrop-blur-[14.79px] bg-[linear-gradient(0deg,rgba(18,18,18,0.3)_0%,rgba(18,18,18,0.3)_100%),linear-gradient(0deg,rgba(248,248,248,0.01)_0%,rgba(248,248,248,0.01)_100%)] rounded-[147.88px] overflow-hidden shadow-[0px_78.87px_59.15px_-39.43px_#00000066,inset_0px_0px_19.72px_#f8f8f840] bg-glow-hover before:content-[''] before:absolute before:inset-0 before:p-[3.7px] before:rounded-[147.88px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                                        <div className="relative w-[79px] h-[79px] top-[23px] left-[25px]">
                                          <img
                                            className="absolute w-[39px] h-[39px] top-[19px] left-5"
                                            alt="Play button"
                                            src="/play--go.svg"
                                          />
                                        </div>
                                      </div>
                                    </div>

                                    <div className="absolute w-[79px] h-[54px] top-5 left-[335px] bg-[#f8f8f80d] rounded-[9.86px] overflow-hidden shadow-[0px_78.87px_59.15px_-39.43px_#00000066,inset_0px_0px_19.72px_#f8f8f840] backdrop-blur-[14.79px] bg-blend-luminosity">
                                      <div className="absolute top-1 left-5 font-semibold text-[#f8f8f8b2] text-[29.6px] text-center tracking-[0] leading-[39.4px] whitespace-nowrap">
                                        4K
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}

                            {index === 0 && (
                              <img
                                className="absolute w-9 h-9 top-[204px] left-[121px]"
                                alt="User icon"
                                src="/user-icon.svg"
                              />
                            )}
                          </div>
                        </div>

                        <div className="flex w-[597px] items-center justify-between px-[28.44px] py-0 absolute top-[43px] left-0">
                          <div className="relative w-fit mt-[-1.78px] font-normal text-[#f8f8f8b2] text-[21.3px] tracking-[0] leading-[28.4px] whitespace-nowrap">
                            Aug
                          </div>
                          <div className="relative w-fit mt-[-1.78px] font-normal text-[#f8f8f8b2] text-[21.3px] tracking-[0] leading-[28.4px] whitespace-nowrap">
                            Sep
                          </div>
                          <div className="relative w-fit mt-[-1.78px] font-normal text-[#f8f8f8b2] text-[21.3px] tracking-[0] leading-[28.4px] whitespace-nowrap">
                            Oct
                          </div>
                        </div>
                      </div>

                      {/* Right
 side - content */}
                      <div className="flex flex-col w-[329px] items-start gap-10 absolute top-[93px] left-[657px]">
                        <div className="flex flex-col h-[235.56px] items-start gap-[21.33px] relative self-stretch w-full">
                          <h2 className="self-stretch mt-[-1.33px] font-medium text-[35.6px] leading-[42.7px] text-[#f8f8f8f2] tracking-[0]">
                            {card.title}
                          </h2>
                          <p className="relative flex-1 w-[296.89px] font-normal text-[#f8f8f8b2] text-[28.4px] tracking-[0] leading-[42.7px]">
                            {card.description}
                          </p>
                        </div>

                        <Button className="inline-flex items-center justify-center gap-[17.78px] px-[56.89px] py-[21.33px] bg-[#282828b2] rounded-[56.89px] border-none shadow-blur backdrop-blur-[50px] bg-blend-luminosity before:content-[''] before:absolute before:inset-0 before:p-[1.78px] before:rounded-[56.89px] before:[background:linear-gradient(169deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_40%,rgba(255,255,255,0)_60%,rgba(255,255,255,0.03)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1]">
                          <span className="relative w-fit mt-[-1.78px] font-medium text-[#f8f8f8b2] text-[28.4px] text-center tracking-[0] leading-[42.7px] whitespace-nowrap">
                            Discover
                          </span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
