"use client";

import { Reveal } from "@/components/reveal";
import { LandingAdmissions } from "./landing/admissions-form";
import { LandingCarousel } from "./landing/carousel";
import { LandingGallery } from "./landing/gallery";
import { LandingHeader } from "./landing/header";
import { LandingHero } from "./landing/hero";
import { LandingHospital } from "./landing/hospital";
import { LandingNoticesFaculty } from "./landing/notices-faculty";
import { LandingPrograms } from "./landing/programs";

export function LandingPage() {
  return (
    <>
      <LandingHeader />
      <LandingHero />
      <Reveal><LandingCarousel /></Reveal>
      <Reveal delayMs={60}><LandingPrograms /></Reveal>
      <Reveal delayMs={60}><LandingHospital /></Reveal>
      <Reveal delayMs={60}><LandingGallery /></Reveal>
      <Reveal delayMs={60}><LandingNoticesFaculty /></Reveal>
      <Reveal delayMs={60}><LandingAdmissions /></Reveal>
    </>
  );
}
