"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimateIn } from "@/components/framer-animations"
import { cn } from "@/lib/utils"

type BillingCycle = "monthly" | "yearly"

interface PricingPlan {
  name: string
  description: string
  price: {
    monthly: number
    yearly: number
  }
  features: {
    included: string[]
    excluded: string[]
  }
  cta: string
  popular?: boolean
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    description: "Perfect for small businesses just getting started",
    price: {
      monthly: 49,
      yearly: 39,
    },
    features: {
      included: [
        "Basic website development",
        "5 email accounts",
        "1GB cloud storage",
        "Standard support (24/48h)",
        "Monthly performance report",
      ],
      excluded: [
        "Custom software development",
        "Database management",
        "Advanced security",
        "Dedicated account manager",
      ],
    },
    cta: "Get Started",
  },
  {
    name: "Professional",
    description: "Ideal for growing businesses with expanding needs",
    price: {
      monthly: 99,
      yearly: 79,
    },
    features: {
      included: [
        "Advanced website development",
        "20 email accounts",
        "10GB cloud storage",
        "Priority support (12/24h)",
        "Weekly performance reports",
        "Database management",
        "Basic security package",
      ],
      excluded: ["Custom software development", "Dedicated account manager"],
    },
    cta: "Go Professional",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations with complex requirements",
    price: {
      monthly: 199,
      yearly: 159,
    },
    features: {
      included: [
        "Custom website development",
        "Unlimited email accounts",
        "50GB cloud storage",
        "24/7 premium support",
        "Daily performance reports",
        "Advanced database management",
        "Enterprise security package",
        "Custom software development",
        "Dedicated account manager",
      ],
      excluded: [],
    },
    cta: "Contact Sales",
  },
]

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly")

  const toggleBillingCycle = () => {
    setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")
  }

  const yearlyDiscount = 20 // 20% discount for yearly billing

  // Function to handle WhatsApp integration
  const handleWhatsAppContact = (planName: string, price: number) => {
    const phoneNumber = "916238687692"
    const message = `Hello! I'm interested in the ${planName} plan at $${price}/month${billingCycle === "yearly" ? " (yearly billing)" : ""}. Can you provide more information?`

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message)

    // Create the WhatsApp API URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <AnimateIn direction="up" className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Transparent Pricing</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Choose the perfect plan for your business needs with no hidden fees
          </p>
        </AnimateIn>

        {/* Billing Toggle */}
        <AnimateIn direction="up" delay={0.1} className="mb-12 flex justify-center">
          <div className="flex items-center rounded-full bg-gray-100 p-1">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-medium transition-all",
                billingCycle === "monthly"
                  ? "bg-white text-purple-900 shadow-sm"
                  : "bg-transparent text-gray-600 hover:text-gray-900",
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-all",
                billingCycle === "yearly"
                  ? "bg-white text-purple-900 shadow-sm"
                  : "bg-transparent text-gray-600 hover:text-gray-900",
              )}
            >
              Yearly
              <span className="absolute -right-2 -top-2 rounded-full bg-green-500 px-2 py-0.5 text-xs font-semibold text-white">
                -{yearlyDiscount}%
              </span>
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
                  plan.popular && "border-primary/20 shadow-lg shadow-primary/10",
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
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="text-sm text-gray-600">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-end">
                    <span className="text-4xl font-bold text-gray-900">
                      ${billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly}
                    </span>
                    <span className="ml-1 text-gray-600">/month</span>
                  </div>
                  {billingCycle === "yearly" && (
                    <p className="mt-1 text-sm text-green-600">Billed annually (${plan.price.yearly * 12}/year)</p>
                  )}
                </div>

                <div className="mb-6 flex-grow">
                  <p className="mb-2 font-medium text-gray-900">Included features:</p>
                  <ul className="mb-4 space-y-2">
                    {plan.features.included.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="mr-2 h-5 w-5 shrink-0 text-green-500" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.features.excluded.length > 0 && (
                    <>
                      <p className="mb-2 font-medium text-gray-900">Not included:</p>
                      <ul className="space-y-2">
                        {plan.features.excluded.map((feature) => (
                          <li key={feature} className="flex items-start">
                            <X className="mr-2 h-5 w-5 shrink-0 text-gray-400" />
                            <span className="text-sm text-gray-500">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                <Button
                  className={cn(
                    "mt-auto flex w-full items-center justify-center gap-2",
                    plan.popular ? "bg-primary hover:bg-primary/90" : "bg-gray-900 hover:bg-gray-800",
                  )}
                  onClick={() =>
                    handleWhatsAppContact(
                      plan.name,
                      billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly,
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
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(109, 8, 56, 0.2), transparent);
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
  )
}
