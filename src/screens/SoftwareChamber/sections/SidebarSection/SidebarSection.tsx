import { ChevronRightIcon } from "lucide-react";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";
import { Button } from "../../../../components/ui/button";

export const SidebarSection = (): JSX.Element => {
  // FAQ data for mapping
  const faqItems = [
    {
      question: "What software development services does your company offer?",
      answer: "",
      defaultOpen: false,
    },
    {
      question: "What industries do you specialize in?",
      answer:
        "Ya gratis dong, masa aplikasi chat aja berbayar sih. Lo kalo nanya yang bener dong. Bayangin aja kalo aplikasi ini berbayar, masa pas chat lo harus bayar setiap karakter. Kalo lo mau bayar mending pake MMS aja dah.",
      defaultOpen: true,
    },
    {
      question: "What sets your company apart from the competition?",
      answer: "",
      defaultOpen: false,
    },
    {
      question: "Is my project idea and information kept confidential?",
      answer: "",
      defaultOpen: false,
    },
  ];

  return (
    <section className="flex flex-col w-full items-center gap-[53.33px] pt-40 pb-20 px-20 bg-white">
      <div className="flex flex-col items-center justify-center gap-40 relative">
        <div className="flex flex-col items-center gap-12 relative">
          <h1 className="relative w-[1573.33px] mt-[-1.33px] [font-family:'Bricolage_Grotesque',Helvetica] font-normal text-transparent text-[93.3px] text-center tracking-[-4.67px] leading-[normal]">
            <span className="font-medium text-[#0c0c0c] tracking-[-4.36px]">
              Comprehensive Answers to the Most Common Questions{" "}
            </span>
            <span className="font-medium text-[#a5a5a5] tracking-[-4.36px]">
              About Our Service
            </span>
            <span className="font-medium text-[#0c0c0c] tracking-[-4.36px]">
              s and How We{" "}
            </span>
            <span className="font-medium text-[#a5a5a5] tracking-[-4.36px]">
              Work
            </span>
          </h1>
          <img
            className="absolute w-20 h-20 top-32 left-[75px]"
            alt="Frame"
            src="/frame-4.svg"
          />
        </div>
        <img
          className="absolute w-[85px] h-[85px] top-[236px] left-[1360px]"
          alt="Frame"
          src="/frame-12.svg"
        />
      </div>

      <div className="flex flex-col w-[1760px] items-start gap-20 relative">
        <div className="flex flex-col w-full items-start gap-[42.67px] relative">
          <div className="flex h-[190.67px] items-center justify-between relative w-full">
            <h2 className="relative w-fit [font-family:'Bricolage_Grotesque',Helvetica] font-medium text-foundationgreyblackg-500 text-[146.7px] tracking-[0] leading-[normal] whitespace-nowrap">
              FAQ
            </h2>
            <div className="flex flex-col items-start gap-8 relative">
              <div className="flex items-center gap-8 relative">
                <div className="relative w-fit [font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-500 text-[29.3px] tracking-[-1.47px] leading-[normal]">
                  All FAQ
                </div>
                <Button
                  className="flex w-[58.67px] h-[58.67px] items-center justify-center p-[5.87px] bg-[#2cceba] rounded-[62.58px]"
                  size="icon"
                >
                  <ChevronRightIcon className="w-[36.37px] h-[36.37px] text-white" />
                </Button>
              </div>
            </div>
          </div>
          <div className="relative w-full h-[1.33px] bg-foundationgreyblackg-50" />
        </div>

        <div className="flex flex-col w-full items-center gap-[146.67px] p-20 relative">
          <div className="w-full">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={`faq-${index}`}
                  value={`item-${index}`}
                  defaultValue={item.defaultOpen ? `item-${index}` : undefined}
                  className="border-b border-foundationgreyblackg-50"
                >
                  <AccordionTrigger className="py-[26px]">
                    <div className="text-left [font-family:'Bricolage_Grotesque',Helvetica] font-medium text-foundationgreyblackg-500 text-[37.3px] tracking-[-1.12px] leading-[48.5px]">
                      {item.question}
                    </div>
                  </AccordionTrigger>
                  {item.answer && (
                    <AccordionContent>
                      <div className="w-[1344px] [font-family:'Outfit',Helvetica] font-normal text-foundationgreyblackg-200 text-[27.3px] tracking-[-0.55px] leading-[38.2px] pb-6">
                        {item.answer}
                      </div>
                    </AccordionContent>
                  )}
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};
