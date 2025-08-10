import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";

export const HeaderSection = (): JSX.Element => {
  // Form field data for mapping
  const formFields = [
    { id: "firstName", placeholder: "First Name" },
    { id: "lastName", placeholder: "Last Name" },
    { id: "email", placeholder: "Email" },
    { id: "jobTitle", placeholder: "Job Title" },
  ];

  return (
    <section className="flex flex-col items-start gap-[140px] px-20 py-40 bg-white w-full">
      <div className="flex flex-col items-center justify-center gap-10 w-full">
        <div className="flex flex-col items-center justify-center gap-20 w-full">
          <h1 className="w-full max-w-[1048.89px] [font-family:'Bricolage_Grotesque',Helvetica] font-normal text-foundationgreyblackg-500 text-[93.3px] tracking-[-4.67px] leading-[normal] text-center">
            <span className="font-semibold text-[#0c0c0c] tracking-[-4.36px]">
              Let&apos;s talk about your next project.{" "}
            </span>
            <span className="font-semibold text-[#a5a5a5] tracking-[-4.36px]">
              We&apos;re here to help.
            </span>
          </h1>
        </div>

        <div className="flex flex-col items-end gap-[66.67px] max-w-[712px]">
          <p className="[font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-200 text-[29.3px] text-center tracking-[0.29px] leading-[41.1px]">
            Deliver personalized experiences to your customers with AI-powered
            recommendation engines and dynamic content generation.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between w-full gap-16 flex-wrap lg:flex-nowrap">
        <img
          className="w-full lg:w-[738.67px] h-[776px] rounded-[26.67px] object-cover"
          alt="Contact us image"
          src="/rectangle-240648291.png"
        />

        <div className="flex flex-col w-full lg:w-[957.33px] items-start gap-8">
          <div className="flex flex-col items-start gap-6 w-full">
            {formFields.map((field) => (
              <Input
                key={field.id}
                id={field.id}
                className="w-full px-[33.33px] py-6 bg-[#f3f3f3] rounded-[14.67px] h-auto [font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-200 text-[21.3px] tracking-[-0.43px]"
                placeholder={field.placeholder}
              />
            ))}

            <div className="flex items-center gap-[13.33px] w-full">
              <Card className="w-[125.33px] h-[82.67px] bg-[#f3f3f3] rounded-[14.67px] flex items-center justify-center">
                <div className="flex items-center gap-[5.33px]">
                  <span className="[font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-200 text-[21.3px] tracking-[-0.43px]">
                    +1
                  </span>
                  <ChevronDownIcon className="w-8 h-8" />
                </div>
              </Card>

              <Input
                id="phone"
                className="w-full px-[33.33px] py-6 bg-[#f3f3f3] rounded-[14.67px] h-auto [font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-200 text-[21.3px] tracking-[-0.43px]"
                placeholder="Phone"
              />
            </div>

            <Textarea
              id="message"
              className="w-full h-[154.67px] px-[33.33px] py-6 bg-[#f3f3f3] rounded-[14.67px] [font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-200 text-[21.3px] tracking-[-0.43px] resize-none"
              placeholder="Your message"
            />
          </div>

          <Button className="flex w-[273.33px] h-[74.67px] items-center justify-between pl-[21.33px] pr-4 py-8 rounded-[60.44px] bg-[linear-gradient(262deg,rgba(44,206,186,1)_0%,rgba(22,173,113,1)_100%)]">
            <span className="[font-family:'Outfit',Helvetica] font-semibold text-foundationgreyblackg-50 text-2xl">
              Submit
            </span>
            <div className="flex w-[53.33px] h-[53.33px] items-center justify-center bg-foundationgreyblackg-50 rounded-[42.67px]">
              <ArrowRightIcon className="w-[43.48px] h-[43.48px] text-black" />
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
};
