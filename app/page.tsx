import { HeroCarousel } from "@/components/hero-carousel";
import {
  AnimateIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/framer-animations";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { ContactForm } from "@/components/contact-form";
import { PricingSection } from "@/components/pricing-section";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { AnimatedLoader } from "@/components/animated-loader";
import { AnimatedTypography } from "@/components/animated-typography";
import { GallerySection } from "@/components/sections/gallery-section";

// Import the sections with typography backgrounds
import { ServicesSection } from "@/components/sections/services-section";
import { AboutSection } from "@/components/sections/about-section";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { TeamSection } from "@/components/sections/team-section";
// import { TrustedClientsSection } from "@/components/trusted-clients-section";
import { GlobeVisualization } from "@/components/globe-visualization";

export default function Home() {
  return (
    <>
      <AnimatedLoader />

      {/* Hero Carousel */}
      <section className="relative">
        <HeroCarousel ctaButtonUrl="https://api.whatsapp.com/send?phone=916238687692" />
      </section>

      {/* Services Section with Typography Background */}
      <ServicesSection />

      {/* About Section with Typography Background */}
      <AboutSection />

      {/* Solutions Section with Typography Background */}
      <SolutionsSection />

      {/* Team Section with Typography Background */}
      <TeamSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* Global Presence Section */}
      <section className="bg-white py-16">
        <GlobeVisualization />
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* Trusted Clients Section with Infinite Scroll - Moved below pricing */}
      {/* <TrustedClientsSection ctaButtonUrl="https://api.whatsapp.com/send?phone=916238687692" /> */}

      {/* Testimonials */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <TestimonialCarousel />
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative overflow-hidden py-20"
        style={{
          background:
            "linear-gradient(135deg, #f5f7ff 0%, #eef1ff 25%, #e8eaff 50%, #f0e7ff 75%, #f5e9ff 100%)",
        }}
      >
        {/* Large Typography Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatedTypography
            text="CONTACT"
            className="absolute -left-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-white opacity-70 sm:text-[20rem]"
          />
        </div>

        <div
          id="contact"
          className="container relative z-10 mx-auto px-4 md:px-6 lg:px-8"
        >
          <div className="grid gap-12 md:grid-cols-2">
            <AnimateIn direction="right">
              <div>
                <h2 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Ready to Transform Your Business?
                </h2>
                <p className="mb-8 max-w-md text-lg text-gray-600">
                  Contact us today to discuss how our IT solutions can help your
                  business grow and succeed in the digital age.
                </p>
                <StaggerContainer className="space-y-6">
                  <StaggerItem>
                    <div className="flex items-center">
                      <Phone className="mr-4 h-5 w-5 text-primary" />
                      <span className="text-gray-700">+91 96331 26408</span>
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <div className="flex items-center">
                      <Mail className="mr-4 h-5 w-5 text-primary" />
                      <span className="text-gray-700">
                        sntechbusiness2024@gmail.com
                      </span>
                    </div>
                  </StaggerItem>
                </StaggerContainer>
              </div>
            </AnimateIn>
            <AnimateIn direction="left" delay={0.2}>
              <div className="rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-xl">
                <ContactForm />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
