import React from "react";
import { Badge } from "../../../../components/ui/badge";

export const TestimonialsSection = (): JSX.Element => {
  // First row of industry categories with their logos
  const topRowIndustries = [
    { name: "Fintech", logoSrc: "/image-1.svg" },
    { name: "Health Care", logoSrc: "/image-1.svg" },
    { name: "Developers", logoSrc: "/image-2.svg" },
    { name: "Software", logoSrc: "/image-5.svg" },
    { name: "Entertainment", logoSrc: "/image.png" },
  ];

  // Second row of industry categories with their logos
  const bottomRowIndustries = [
    { name: "Hospitality", logoSrc: "" }, // Empty logo placeholder
    { name: "Hospitality", logoSrc: "/rectangle-4230.svg" },
    { name: "Manufacturing", logoSrc: "/rectangle-4230.svg" },
    { name: "Energy", logoSrc: "/rectangle-4225.svg" },
    { name: "Auto Motive", logoSrc: "/rectangle-4223.svg" },
    { name: "Agriculture", logoSrc: "/rectangle-4224.svg" },
    {
      name: "Developers",
      logoSrc: "/rectangle-4225.svg",
      textColor: "text-[#eb463b]",
    },
  ];

  return (
    <section className="flex flex-col w-full items-center gap-[72px] py-16 bg-[#090b0f]">
      <Badge className="flex items-center justify-center gap-[10.67px] px-[18.67px] py-[13.33px] rounded-[40px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(0,0,0,1)_0%,rgba(44,206,186,1)_100%)]">
        <img className="w-4 h-4" alt="Star stroke" src="/star-1--stroke-.svg" />
        <span className="font-light text-white text-[18.7px] font-['Inter',Helvetica]">
          Smarter Idea, instant soultions
        </span>
      </Badge>

      <div className="flex flex-col w-full gap-[62.67px]">
        {/* Top row of industries */}
        <div className="flex items-center gap-[46.67px] overflow-x-auto">
          {topRowIndustries.map((industry, index) => (
            <React.Fragment key={`top-industry-${index}`}>
              <img
                className={`w-[172px] h-[72px] object-cover ${index === 4 ? "rounded-[57.33px]" : ""}`}
                alt={`${industry.name} logo`}
                src={industry.logoSrc}
              />
              <div className="font-['DM_Sans',Helvetica] font-semibold text-white text-[28px] tracking-[-0.56px] leading-[36.4px] whitespace-nowrap">
                {industry.name}
              </div>
              {index === topRowIndustries.length - 1 && (
                <img
                  className="w-[152px] h-[72px] object-cover"
                  alt="Image"
                  src="/image-3.svg"
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Bottom row of industries */}
        <div className="flex items-center gap-[46.67px] overflow-x-auto">
          {bottomRowIndustries.map((industry, index) => (
            <React.Fragment key={`bottom-industry-${index}`}>
              {index === 0 ? (
                <div className="w-[172px] h-[72px] rounded-[57.33px]"></div>
              ) : (
                industry.logoSrc && (
                  <img
                    className="w-[172px] h-[72px] object-cover"
                    alt={`${industry.name} logo`}
                    src={industry.logoSrc}
                  />
                )
              )}
              <div
                className={`${industry.textColor || "text-white"} ${industry.name === "Manufacturing" ? "w-[191px]" : "w-fit"} font-['DM_Sans',Helvetica] font-semibold text-[28px] tracking-[-0.56px] leading-[36.4px] ${industry.name !== "Manufacturing" ? "whitespace-nowrap" : ""}`}
              >
                {industry.name}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
