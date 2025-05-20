"use client";

import { Facebook, Linkedin, MapPin, Phone, Twitter } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#111827] text-white">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <div className="mb-4">
              <img
                src="/sn-tech-logo.png"
                alt="SN Tech Business Solutions"
                className="h-16"
              />
            </div>
            <p className="mb-4">
              Innovative IT solutions that transform your business operations
              and drive growth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Database Management
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Cloud Solutions
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  IT Consulting
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Our Offices</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-2 mt-1 text-white" />
                  <div>
                    <p className="font-medium">Head Office</p>
                    <p>Near South Indian Bank</p>
                    <p>Ambalavayal, Wayanad - Kerala</p>
                  </div>
                </div>
                <div className="flex items-center mt-2 ml-7">
                  <Phone className="h-4 w-4 mr-2 text-white" />
                  <a
                    href="tel:+919633126408"
                    className="hover:text-primary transition-colors"
                  >
                    +91 96331 26408
                  </a>
                </div>
              </div>

              <div>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 mr-2 mt-1 text-white" />
                  <div>
                    <p className="font-medium">Calicut Office</p>
                    <p>Near Water Authority</p>
                    <p>Malaparamba, Calicut - Kerala</p>
                  </div>
                </div>
                <div className="flex items-center mt-2 ml-7">
                  <Phone className="h-4 w-4 mr-2 text-white" />
                  <a
                    href="tel:04952062068"
                    className="hover:text-primary transition-colors"
                  >
                    0495 206 2068
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p>© 2025 SN Tech Business Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
