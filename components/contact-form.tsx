"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { CheckCircle, Mail, MessageSquare, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  // Add a new state for error handling
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  // Update the handleSubmit function to handle errors better
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null); // Reset any previous errors

    try {
      // Create form data to send
      const formData = new FormData();
      formData.append("name", formState.name);
      formData.append("email", formState.email);
      formData.append("company", formState.company);
      formData.append("message", formState.message);

      // Send the form data to our server action
      const response = await fetch("/api/send-email", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send email");
      }

      // Show success message
      setIsSubmitted(true);

      // Reset form after showing success message
      setTimeout(() => {
        setIsSubmitted(false);
        setFormState({
          name: "",
          email: "",
          company: "",
          message: "",
        });
      }, 5000);
    } catch (error) {
      console.error("Error sending email:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to send your message. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFocus = (fieldName: string) => {
    setActiveField(fieldName);
  };

  const handleBlur = () => {
    setActiveField(null);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-purple-100"></div>
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-purple-50"></div>
        <div className="absolute top-1/4 left-1/3 h-40 w-40 rounded-full bg-purple-50/50"></div>

        {/* Decorative lines */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 L100,0 L100,100 L0,100 Z"
            fill="none"
            stroke="rgba(139, 92, 246, 0.1)"
            strokeWidth="0.5"
          ></path>
          <path
            d="M0,50 L100,50"
            fill="none"
            stroke="rgba(139, 92, 246, 0.05)"
            strokeWidth="0.5"
          ></path>
          <path
            d="M50,0 L50,100"
            fill="none"
            stroke="rgba(139, 92, 246, 0.05)"
            strokeWidth="0.5"
          ></path>
        </svg>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2">
        {/* Left side - Content */}
        <div className="relative z-10 bg-gradient-to-br from-primary to-primary/80 p-8 md:p-12 text-white">
          <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-primary/30 blur-xl"></div>
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-xl"></div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-6">
                Let's Start a Conversation
              </h2>
              <p className="text-white/90 mb-8">
                Ready to transform your business with cutting-edge technology
                solutions? Our team of experts is here to help you achieve your
                goals.
              </p>
            </motion.div>

            <div className="mt-12 space-y-10">
              <motion.div
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <div className="w-6 mr-5 flex justify-center">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Email Us</h3>
                  <p className="text-white">sntechbusiness2024@gmail.com</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <div className="w-6 mr-5 flex justify-center">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Live Chat
                  </h3>
                  <p className="text-white">Available 24/7 for support</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="relative z-10 p-8 md:p-12">
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-full flex-col items-center justify-center space-y-6 text-center py-12"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Thank You!</h3>
              <p className="text-gray-600 max-w-md">
                Your message has been sent successfully to
                sntechbusinesssolutions@gmail.com. One of our team members will
                get back to you shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Send us a message
              </h3>

              <div className="space-y-4">
                <div className="relative">
                  <label
                    className={cn(
                      "absolute left-3 transition-all duration-200 pointer-events-none",
                      activeField === "name" || formState.name
                        ? "-top-2 text-xs text-primary bg-white px-1"
                        : "top-3 text-gray-500"
                    )}
                  >
                    Your Name
                  </label>
                  <Input
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus("name")}
                    onBlur={handleBlur}
                    required
                    className={cn(
                      "border-gray-300 pt-3 focus:border-primary focus:ring-primary",
                      activeField === "name" &&
                        "border-primary ring-1 ring-primary"
                    )}
                  />
                </div>

                <div className="relative">
                  <label
                    className={cn(
                      "absolute left-3 transition-all duration-200 pointer-events-none",
                      activeField === "email" || formState.email
                        ? "-top-2 text-xs text-primary bg-white px-1"
                        : "top-3 text-gray-500"
                    )}
                  >
                    Email Address
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus("email")}
                    onBlur={handleBlur}
                    required
                    className={cn(
                      "border-gray-300 pt-3 focus:border-primary focus:ring-primary",
                      activeField === "email" &&
                        "border-primary ring-1 ring-primary"
                    )}
                  />
                </div>

                <div className="relative">
                  <label
                    className={cn(
                      "absolute left-3 transition-all duration-200 pointer-events-none",
                      activeField === "company" || formState.company
                        ? "-top-2 text-xs text-primary bg-white px-1"
                        : "top-3 text-gray-500"
                    )}
                  >
                    Company Name (Optional)
                  </label>
                  <Input
                    name="company"
                    value={formState.company}
                    onChange={handleChange}
                    onFocus={() => handleFocus("company")}
                    onBlur={handleBlur}
                    className={cn(
                      "border-gray-300 pt-3 focus:border-primary focus:ring-primary",
                      activeField === "company" &&
                        "border-primary ring-1 ring-primary"
                    )}
                  />
                </div>

                <div className="relative">
                  <label
                    className={cn(
                      "absolute left-3 transition-all duration-200 pointer-events-none",
                      activeField === "message" || formState.message
                        ? "-top-2 text-xs text-primary bg-white px-1"
                        : "top-3 text-gray-500"
                    )}
                  >
                    How can we help you?
                  </label>
                  <Textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus("message")}
                    onBlur={handleBlur}
                    required
                    className={cn(
                      "min-h-[120px] border-gray-300 pt-6 focus:border-primary focus:ring-primary",
                      activeField === "message" &&
                        "border-primary ring-1 ring-primary"
                    )}
                  />
                </div>
              </div>

              <Button
                type="submit"
                className={cn(
                  "w-full bg-primary hover:bg-primary/90 text-white group",
                  isSubmitting && "opacity-70"
                )}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="mr-2 h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Processing...
                  </div>
                ) : (
                  <span className="flex items-center justify-center">
                    Submit Message
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                )}
              </Button>
              {error && (
                <div className="text-red-500 text-sm mt-1">{error}</div>
              )}
              {error && (
                <div className="mt-4 rounded-md bg-red-50 p-4 text-sm text-red-600">
                  <p>{error}</p>
                  <p className="mt-2">
                    Please try again or contact us directly at
                    sntechbusinesssolutions@gmail.com
                  </p>
                </div>
              )}

              <p className="text-center text-xs text-gray-500">
                By submitting this form, you agree to our{" "}
                <a href="#" className="text-purple-600 hover:underline">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="#" className="text-purple-600 hover:underline">
                  Terms of Service
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
