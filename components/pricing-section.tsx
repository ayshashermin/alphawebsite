"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimateIn } from "@/components/framer-animations";
import { cn } from "@/lib/utils";

interface PricingPlan {
  name: string;
  type: string;
  description: string;
  price: number;
  currency: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Basic",
    type: "(Single Store)",
    description: "Perfect for small jewellery retailers just getting started",
    price: 40000,
    currency: "Rs.",
    features: [
      "Sales",
      "Purchase",
      "Advance",
      "GST Reports",
      "Bulk Barcode",
      "Payment & Receipts",
      "Smith Liability",
      "Standard Reports",
      "Standard Security",
    ],
    cta: "Try it now",
  },
  {
    name: "Premium",
    type: "(Single Store)",
    description: "For large jewellery retailers with complex requirements",
    price: 200000,
    currency: "Rs.",
    features: [
      "Mobile Application",
      "Purchase + Sale",
      "Multi Branch Connection",
      "Bulk Stock + Barcoding",
      "Premium Security",
      "Finance & Operations",
      "Advance + Scheme Management",
      "Premium Dashboards",
      "Custom Reports",
      "Premium Security",
    ],
    cta: "Try it now",
    popular: true,
  },
  {
    name: "Standard",
    type: "(Single Store)",
    description: "Ideal for growing jewellery retailers with expanding needs",
    price: 85000,
    currency: "Rs.",
    features: [
      "Purchase + Barcoding",
      "Finance & Operations",
      "Advance + Scheme Management",
      "Custom Reports",
      "Bulk Stock + Barcoding",
      "Smith Liability",
      "GST Reports",
      "Enhanced Security",
    ],
    cta: "Try it now",
  },
];

export function PricingSection() {
  const [pricingType, setPricingType] = useState<"single" | "amc">("single");

  // Function to handle WhatsApp integration
  const handleWhatsAppContact = (
    planName: string,
    price: number,
    currency: string
  ) => {
    const phoneNumber = "916238687692";
    const message = `Hello! I'm interested in the ${planName} plan at ${currency}${price.toLocaleString(
      "en-US"
    )}${
      pricingType === "amc" ? " with 15% AMC" : ""
    }. Can you provide more information?`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);

    // Create the WhatsApp API URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <AnimateIn direction="up" className="mb-4 text-center">
          <p className="text-lg font-medium text-gray-600">
            Jewellery Retail Software
          </p>
        </AnimateIn>

        <AnimateIn direction="up" className="mb-4 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose Your Software Packs
          </h2>
        </AnimateIn>

        <AnimateIn direction="up" className="mb-8 text-center">
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Choose the perfect software package that fits your needs and budget.
            Compare features in our Basic, Standard, and Premium plans to find
            the best option for you.
          </p>
        </AnimateIn>

        {/* Toggle Button */}
        <AnimateIn direction="up" className="mb-12 flex justify-center">
          <div className="inline-flex items-center rounded-full bg-primary p-1">
            <button
              onClick={() => setPricingType("single")}
              className={cn(
                "rounded-full px-6 py-2 text-sm font-medium transition-colors",
                pricingType === "single"
                  ? "bg-amber-400 text-gray-900"
                  : "text-white hover:text-amber-100"
              )}
            >
              Single Store
            </button>
            <button
              onClick={() => setPricingType("amc")}
              className={cn(
                "rounded-full px-6 py-2 text-sm font-medium transition-colors",
                pricingType === "amc"
                  ? "bg-amber-400 text-gray-900"
                  : "text-white hover:text-amber-100"
              )}
            >
              15% AMC
            </button>
          </div>
        </AnimateIn>

        {/* Pricing Cards */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <AnimateIn key={plan.name} direction="up" delay={0.2 + index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className={cn(
                  "pricing-card relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300",
                  plan.popular &&
                    "border-primary/20 shadow-lg shadow-primary/10"
                )}
              >
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

                {plan.popular && (
                  <div className="absolute -right-12 top-6 rotate-45 bg-primary px-12 py-1 text-xs font-semibold text-white">
                    Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="mb-1 text-xl font-bold text-gray-900">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-500">{plan.type}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-end">
                    <span className="text-xl font-medium text-gray-900">
                      {plan.currency}
                    </span>
                    <span className="text-4xl font-bold text-gray-900">
                      {pricingType === "amc"
                        ? Math.round(plan.price * 1.15).toLocaleString("en-US")
                        : plan.price.toLocaleString("en-US")}
                    </span>
                  </div>
                  {pricingType === "amc" && (
                    <p className="mt-1 text-sm text-green-600">
                      Includes 15% Annual Maintenance Contract
                    </p>
                  )}
                </div>

                <div className="mb-6 flex-grow">
                  <p className="mb-2 font-medium text-gray-900">
                    Included features:
                  </p>
                  <ul className="mb-4 space-y-2">
                    {plan.features.map((feature, idx) => (
                      <li key={feature + idx} className="flex items-start">
                        <Check className="mr-2 h-5 w-5 shrink-0 text-green-500" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className={cn(
                    "mt-auto flex w-full items-center justify-center gap-2",
                    plan.popular
                      ? "bg-primary hover:bg-primary/90"
                      : "bg-gray-900 hover:bg-gray-800"
                  )}
                  onClick={() =>
                    handleWhatsAppContact(
                      plan.name,
                      pricingType === "amc"
                        ? Math.round(plan.price * 1.15)
                        : plan.price,
                      plan.currency
                    )
                  }
                >
                  <MessageCircle className="h-4 w-4" />
                  {plan.cta}
                </Button>
              </motion.div>
            </AnimateIn>
          ))}
        </div>

        {/* Additional Info */}
        <AnimateIn direction="up" delay={0.5} className="mt-8 text-center">
          <p className="text-gray-600">
            All plans include a 14-day free trial. No credit card required.
            <br />
            Need a custom solution?{" "}
            <a
              href="https://api.whatsapp.com/send?phone=916238687692&text=Hello%21%20I%27m%20interested%20in%20a%20custom%20solution.%20Can%20you%20help%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:text-primary/90"
            >
              Contact our sales team
            </a>
            .
          </p>
        </AnimateIn>
      </div>

      {/* Add the CSS for the animated gradient */}
      <style jsx global>{`
        .pricing-card {
          position: relative;
          overflow: hidden;
        }

        .pricing-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(109, 8, 56, 0.2),
            transparent
          );
          transition: left 0.5s ease;
          z-index: -1;
        }

        .pricing-card:hover::before {
          animation: gradientSlide 2s ease forwards;
        }

        @keyframes gradientSlide {
          0% {
            left: -100%;
          }
          50% {
            left: 100%;
          }
          100% {
            left: 200%;
          }
        }
      `}</style>
    </section>
  );
}
