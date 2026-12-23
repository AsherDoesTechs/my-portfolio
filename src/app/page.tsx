/**
 * @license
 * Copyright (c) 2025 [Your Full Name]. All rights reserved.
 * * This source code and all associated files are proprietary and confidential.
 * Unauthorized copying, distribution, or modification of this file,
 * via any medium, is strictly prohibited.
 *
 * For licensing inquiries or permission, contact: [Asherbasco93@gmail.com]
 */

"use client";

import Hero from "../../public/components/sections/Hero";
import InfoCards from "../../public/components/sections/InfoCards";
import Services from "../../public/components/sections/Services";
import FeaturedProjects from "../../public/components/sections/DevelopedProjects";
import Journey from "../../public/components/sections/Journey";
import TechStacks from "../../public/components/sections/TechStack";
import ExperienceCarousel from "../../public/components/sections/ExperienceCarousel";
import Certifications from "../../public/components/sections/Certifications";
import TestimonialsPreview from "../../public/components/sections/TestimonialsPreview";
import Contact from "../../public/components/sections/Contact";
import Footer from "../../public/components/sections/Footer";

export default function HomePage() {
  return (
    <main id="main" className="bg-gray-50 text-black">
      {/* Soft off-white background */}
      <Hero />
      <InfoCards />
      <Services />
      <FeaturedProjects />
      <Journey />
      <TechStacks />
      <ExperienceCarousel />
      <Certifications />
      <TestimonialsPreview />
      <Contact />
      <Footer />
    </main>
  );
}
