"use client";

import type React from "react";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedTypography } from "@/components/animated-typography";
import Link from "next/link";

// Define the solution type
interface Solution {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  benefits: string[];
  features: string[];
  image: string;
  icon?: React.ReactNode;
}

// All solutions data
const allSolutions: Solution[] = [
  {
    id: "jewellery-retail",
    title: "Jewellery Retail",
    description:
      "Specialized software designed to streamline and optimize operations in jewelry retail businesses.",
    longDescription:
      "Our Jewellery Retail software is a specialized tool designed to streamline and optimize operations in jewelry businesses. It provides comprehensive solutions for inventory tracking, billing, customer management, gold/silver weight-based pricing, and integrations for e-commerce or accounting. Designed specifically for the unique needs of jewelry retailers, our software helps you manage your business more efficiently while providing exceptional customer service.",
    benefits: [
      "Simplified inventory management for precious items",
      "Accurate weight-based pricing calculations",
      "Enhanced customer relationship management",
      "Streamlined billing and invoicing",
      "Improved sales tracking and reporting",
      "Secure data management for high-value inventory",
    ],
    features: [
      "Gold and silver weight-based pricing",
      "Barcode scanning and RFID integration",
      "Customer purchase history tracking",
      "Integrated POS system",
      "E-commerce platform integration",
      "Detailed reporting and analytics",
    ],
    image: "/jewellery-retail.png",
  },
  {
    id: "chitflow-application",
    title: "Chitflow Application",
    description:
      "Empowers businesses to effortlessly track and manage clients' varied monthly payment schemes.",
    longDescription:
      "Our Chitflow Application empowers businesses to effortlessly track and manage clients' varied monthly payment schemes. With an intuitive dashboard and robust search, Chitflow replaces cumbersome spreadsheets giving you clear visibility and control over every subscription. The system allows you to visualize total collections, upcoming dues, and client-wise breakdown in real time, define and assign multiple payment plans per client—each with its own amount, duration, and billing cycle, and send SMS or email alerts to clients ahead of due dates, reducing late payments and follow-up overhead.",
    benefits: [
      "Simplified management of complex payment schemes",
      "Real-time visibility of collections and dues",
      "Reduced late payments through automated reminders",
      "Improved cash flow management",
      "Enhanced client relationship management",
      "Elimination of manual tracking spreadsheets",
    ],
    features: [
      "Intuitive dashboard with payment analytics",
      "Multiple payment plan management per client",
      "Automated SMS and email payment reminders",
      "Customizable payment schemes and durations",
      "Comprehensive client payment history",
      "Robust search and filtering capabilities",
    ],
    image: "/chitflow-application.jpeg",
  },
  {
    id: "ticketing-system",
    title: "Ticketing System",
    description:
      "A streamlined platform designed to help businesses manage internal and external issues with ease.",
    longDescription:
      "Our Ticketing System is a streamlined platform designed to help businesses manage internal and external issues with ease. Whether it's employee requests or client complaints, every ticket is tracked, assigned, and resolved efficiently ensuring no problem goes unnoticed. The system automatically assigns tickets to the relevant department based on the issue type, allows users to track the progress of their tickets from creation to resolution, and provides a centralized panel for managing all tickets, users, and response time analytics.",
    benefits: [
      "Efficient issue tracking and resolution",
      "Improved customer and employee satisfaction",
      "Reduced response times for critical issues",
      "Better resource allocation for support teams",
      "Comprehensive analytics for service improvement",
      "Streamlined communication between departments",
    ],
    features: [
      "Automatic ticket assignment based on issue type",
      "Real-time ticket progress tracking",
      "Customizable ticket categories and priorities",
      "SLA management and escalation workflows",
      "Comprehensive reporting and analytics dashboard",
      "Integration with email and messaging platforms",
    ],
    image: "/ticketing-system.jpeg",
  },
  {
    id: "jewellery-wholesale",
    title: "Jewellery Wholesale",
    description:
      "Comprehensive system for managing bulk purchase and distribution of jewelry items to retailers and resellers.",
    longDescription:
      "Our Jewellery Wholesale software facilitates the bulk purchase and distribution of jewelry items to retailers, resellers, or other businesses. Acting as a digital bridge between manufacturers and retailers, our system helps wholesalers manage inventory, process bulk orders, track shipments, and offer products at discounted rates due to bulk purchasing. With our solution, jewelry wholesalers can efficiently manage their operations and grow their distribution network.",
    benefits: [
      "Efficient bulk order processing",
      "Streamlined supplier relationship management",
      "Optimized pricing strategies for wholesalers",
      "Enhanced inventory forecasting",
      "Improved distribution logistics",
      "Comprehensive customer account management",
    ],
    features: [
      "Bulk order management system",
      "Tiered pricing structure management",
      "Supplier portal integration",
      "Automated reorder point notifications",
      "Multi-location inventory tracking",
      "Wholesale customer relationship management",
    ],
    image: "/jewellery-wholesale.jpeg",
  },
  {
    id: "jewellery-factory",
    title: "Jewellery Factory",
    description:
      "Manufacturing management system for producing jewelry items at scale while maintaining quality and design consistency.",
    longDescription:
      "Our Jewellery Factory software is designed for manufacturing units that produce a variety of jewelry items, from fine and custom pieces to bulk fashion accessories. This comprehensive solution helps factory managers track production processes, manage raw materials inventory, control quality, and coordinate with designers. Our system ensures that jewelry can be created at scale while maintaining quality and design consistency throughout the manufacturing process.",
    benefits: [
      "Streamlined production workflow management",
      "Precise raw material inventory control",
      "Enhanced quality assurance processes",
      "Improved production scheduling",
      "Detailed cost tracking and analysis",
      "Efficient design-to-production pipeline",
    ],
    features: [
      "Production line management",
      "Raw material tracking by weight and quality",
      "Design catalog and specification management",
      "Quality control checkpoints and reporting",
      "Worker productivity tracking",
      "Cost calculation and estimation tools",
    ],
    image: "/jewellery-factory.jpeg",
  },
  {
    id: "hrms",
    title: "HRMS",
    description:
      "Digital tool designed to manage, automate, and streamline HR processes within an organization.",
    longDescription:
      "Our HRMS (Human Resource Management System) software is a digital tool designed to manage, automate, and streamline HR processes within an organization. It enhances efficiency by centralizing employee data and facilitating key HR functions, such as payroll, recruitment, performance evaluation, and compliance. Our comprehensive solution helps HR departments reduce administrative burden, improve employee experience, and ensure regulatory compliance across all aspects of human resource management.",
    benefits: [
      "Centralized employee data management",
      "Automated payroll processing",
      "Streamlined recruitment and onboarding",
      "Enhanced performance management",
      "Improved compliance with labor regulations",
      "Reduced administrative workload for HR staff",
    ],
    features: [
      "Employee self-service portal",
      "Attendance and leave management",
      "Payroll processing and tax calculations",
      "Recruitment and applicant tracking",
      "Performance evaluation system",
      "Compliance monitoring and reporting",
    ],
    image: "/hrms.jpeg",
  },
  {
    id: "crm",
    title: "CRM",
    description:
      "Tool that helps businesses manage interactions with current and potential customers.",
    longDescription:
      "Our CRM (Customer Relationship Management) software is a powerful tool that helps businesses manage interactions with current and potential customers. It centralizes customer data, streamlines communication, and enhances sales, marketing, and customer support processes. Our solution provides a 360-degree view of customer interactions, enabling businesses to build stronger relationships, improve customer satisfaction, and drive sales growth through data-driven insights and automated workflows.",
    benefits: [
      "Enhanced customer experience and satisfaction",
      "Increased sales conversion rates",
      "Improved customer retention",
      "Data-driven marketing strategies",
      "Streamlined sales processes",
      "Better team collaboration on customer accounts",
    ],
    features: [
      "Contact and lead management",
      "Sales pipeline visualization",
      "Email marketing integration",
      "Customer service and support ticketing",
      "Performance analytics and reporting",
      "Mobile CRM for field sales teams",
    ],
    image: "/crm.jpeg",
  },
  {
    id: "inventory",
    title: "Inventory Management",
    description:
      "Digital solution designed to help businesses efficiently track, manage, and optimize their inventory.",
    longDescription:
      "Our Inventory Management Software is a comprehensive digital solution designed to help businesses efficiently track, manage, and optimize their inventory. It ensures real-time visibility into stock levels, streamlines operations, and minimizes losses due to overstocking or stockouts. With features like automated reordering, barcode scanning, and detailed analytics, our system helps businesses maintain optimal inventory levels, reduce carrying costs, and improve overall operational efficiency.",
    benefits: [
      "Real-time inventory visibility",
      "Reduced stockouts and overstock situations",
      "Lower inventory carrying costs",
      "Improved order fulfillment accuracy",
      "Enhanced supplier management",
      "Data-driven inventory forecasting",
    ],
    features: [
      "Barcode and QR code scanning",
      "Automated reorder point management",
      "Multi-location inventory tracking",
      "Batch and expiry date tracking",
      "Inventory valuation reporting",
      "Supplier and purchase order management",
    ],
    image: "/inventory.jpeg",
  },
  {
    id: "mobile-application",
    title: "Mobile Application",
    description:
      "Custom software programs designed to run on mobile devices like smartphones or tablets.",
    longDescription:
      "Our Mobile Application development services create software programs designed to run seamlessly on mobile devices like smartphones or tablets. We develop custom mobile apps that serve various purposes, from productivity and communication to e-commerce, customer engagement, and entertainment. Our development team creates native apps for both Android and iOS platforms, as well as cross-platform solutions, ensuring your business can reach customers wherever they are with intuitive, feature-rich mobile experiences.",
    benefits: [
      "Enhanced customer engagement and loyalty",
      "Improved brand visibility and recognition",
      "Direct marketing channel to customers",
      "Increased sales through mobile commerce",
      "Valuable customer data collection",
      "Competitive advantage in digital marketplace",
    ],
    features: [
      "Native iOS and Android development",
      "Cross-platform solutions",
      "Intuitive UI/UX design",
      "Secure payment gateway integration",
      "Push notification capabilities",
      "Offline functionality options",
    ],
    image: "/mobile-app.jpeg",
  },
  {
    id: "lab",
    title: "Lab Management",
    description:
      "Digital solutions designed to streamline and automate the operations of laboratories across various industries.",
    longDescription:
      "Our Lab Management software refers to digital solutions designed to streamline and automate the operations of laboratories across various industries, such as healthcare, pharmaceuticals, environmental testing, and research. These systems enhance efficiency, accuracy, and compliance with regulatory standards. Our comprehensive lab management solution includes sample tracking, test result management, equipment maintenance scheduling, and regulatory compliance features to ensure your laboratory operates at peak efficiency while maintaining the highest quality standards.",
    benefits: [
      "Improved testing accuracy and reliability",
      "Enhanced regulatory compliance",
      "Streamlined sample processing workflow",
      "Reduced manual documentation errors",
      "Better resource allocation and planning",
      "Comprehensive audit trail for all lab activities",
    ],
    features: [
      "Sample tracking and management",
      "Test result recording and validation",
      "Equipment calibration and maintenance tracking",
      "Quality control monitoring",
      "Regulatory compliance documentation",
      "Integrated reporting and analytics",
    ],
    image: "/lab.jpeg",
  },
  {
    id: "clinic",
    title: "Clinic Management",
    description:
      "Digital solution designed to help clinics manage their daily operations, improve patient care, and streamline administrative tasks.",
    longDescription:
      "Our Clinic Management software is a comprehensive digital solution designed to help clinics manage their daily operations, improve patient care, and streamline administrative tasks. It handles functions like patient registration, appointment scheduling, billing, medical records management, and reporting. Our system helps healthcare providers focus more on patient care by reducing administrative burden, ensuring accurate record-keeping, and facilitating smooth clinic operations from patient check-in to follow-up care.",
    benefits: [
      "Streamlined patient appointment scheduling",
      "Improved patient record management",
      "Enhanced billing and insurance processing",
      "Better resource allocation for staff and facilities",
      "Reduced administrative workload",
      "Improved patient communication and follow-up",
    ],
    features: [
      "Patient registration and electronic health records",
      "Appointment scheduling and reminders",
      "Billing and insurance claim processing",
      "Prescription management",
      "Laboratory test ordering and result tracking",
      "Reporting and analytics dashboard",
    ],
    image: "/developer-activity.png",
  },
  {
    id: "invoiceMaker",
    title: "Invoice & Expense Management System",
    description:
      "A smart solution to create invoices, track expenses, and monitor total income effortlessly.",
    longDescription:
      "Our Invoice & Expense Management System is designed for freelancers, small businesses, and agencies to easily handle their financial documentation. The system allows users to create professional invoices, add clients, track expenses, and analyze total income and spending patterns. With simple UI and automated calculations, it helps users understand cash flow better, avoid manual errors, and maintain financial clarity at all times.",
    benefits: [
      "Track monthly and total business income in real-time",
      "Easily maintain expenses and avoid manual bookkeeping",
      "Generate professional invoices with client details",
      "Improves financial clarity and transparency",
      "Helps users understand profit/loss instantly",
      "Saves time and boosts financial productivity",
    ],
    features: [
      "Invoice creation & management",
      "Expense tracking & categorization",
      "Income vs Expense analytics dashboard",
      "Client management",
      "Downloadable invoice formats",
      "Graphical insights on financial flow",
    ],
    image: "/invoice.png",
  },
];

// Solution Card Component
function SolutionCard({ solution }: { solution: Solution }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
      className="group overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-xl"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={solution.image || "/placeholder.svg"}
          alt={solution.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">
          {solution.title}
        </h3>
      </div>
      <div className="p-6">
        <p className="mb-4 text-gray-600">{solution.description}</p>
        <div className="mb-6 space-y-2">
          {solution.benefits.slice(0, 3).map((benefit, index) => (
            <div key={index} className="flex items-start">
              <CheckCircle className="mr-2 h-4 w-4 shrink-0 text-green-500" />
              <span className="text-sm text-gray-700">{benefit}</span>
            </div>
          ))}
        </div>
        <a
          href="https://api.whatsapp.com/send?phone=916238687692"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-primary hover:underline"
        >
          Learn more <ArrowRight className="ml-1 h-4 w-4" />
        </a>
      </div>
    </motion.div>
  );
}

export default function SolutionsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.2 });

  // All solutions
  const displaySolutions = allSolutions;

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-32 pb-16 md:pt-40 md:pb-24">
        {/* Large Typography Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatedTypography
            text="SOLUTIONS"
            className="absolute -left-20 top-0 text-[12rem] font-extrabold uppercase leading-none tracking-tighter text-gray-200 opacity-80 sm:text-[15rem]"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-50 to-white"></div>
        <div className="container relative z-10 mx-auto px-4">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial={{ opacity: 0 }}
            animate={isHeroInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={
                isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }
              }
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl"
            >
              Business{" "}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Solutions
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={
                isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-8 text-xl text-gray-600"
            >
              Specialized technology solutions designed for your
              industry-specific needs to drive efficiency, growth, and
              competitive advantage.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={
                isHeroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a
                href="https://api.whatsapp.com/send?phone=916238687692"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Request a Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* All Solutions Grid */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">
              Our Business Solutions
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Discover our comprehensive range of specialized software solutions
              designed to address the unique challenges of your industry.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {displaySolutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold">
            Ready to Transform Your Business?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
            Contact our team today to discuss how our specialized solutions can
            address your specific business challenges and help you achieve your
            goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://api.whatsapp.com/send?phone=916238687692"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                Contact Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
