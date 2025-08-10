import React from "react";
import { CallToActionSection } from "./sections/CallToActionSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { HeaderSection } from "./sections/HeaderSection";
import { HeroSection } from "./sections/HeroSection";
import { MainContentSection } from "./sections/MainContentSection";
import { NavigationSection } from "./sections/NavigationSection";
import { SidebarSection } from "./sections/SidebarSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

export const SoftwareChamber = (): JSX.Element => {
  return (
    <div className="bg-[#090b0f] flex flex-col items-center w-full">
      <div className="bg-[#090b0f] w-full relative">
        {/* Main content sections in correct order */}
        <CallToActionSection />
        <HeroSection />
        <FooterSection />
        <NavigationSection />
        <TestimonialsSection />
        <MainContentSection />
        <SidebarSection />
        <HeaderSection />
        <FeaturesSection />
      </div>
    </div>
  );
};
