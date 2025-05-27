"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from "next/navigation";

export function FloatingNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (href: string) => (e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (pathname !== "/") {
        router.push(`/${href}`);
      } else {
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
        window.history.replaceState(null, "", href);
      }
      setIsOpen(false);
    }
  };

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Our Team", href: "#team" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "lg:bg-white/90 lg:backdrop-blur-md lg:shadow-md lg:py-4 bg-primary py-4"
            : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto flex items-center justify-between px-4 md:px-6 lg:px-8">
          <Link href="/" className="flex items-center">
            <img
              src={scrolled ? "/sn-tech-logo.png" : "/sn-tech-logo-white.png"}
              alt="SN Tech Business Solutions"
              className="h-12 md:h-14 transition-all duration-300 object-contain w-auto"
              style={{ maxWidth: "220px" }}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex space-x-10">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={handleNavClick(item.href)}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-primary",
                      scrolled ? "text-gray-700" : "text-white"
                    )}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <a
              href="https://api.whatsapp.com/send?phone=916238687692"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                className={cn(
                  "transition-all flex items-center gap-2",
                  scrolled
                    ? "bg-primary text-white hover:bg-primary/90"
                    : "bg-white text-primary hover:bg-primary/10"
                )}
              >
                <MessageCircle className="h-4 w-4" />
                Enquire Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="text-white lg:hidden z-50"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation - Separate from header */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-primary pt-20 lg:hidden overflow-y-auto">
          <nav className="container mx-auto px-4">
            <ul className="space-y-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block text-xl font-medium text-white hover:text-primary/70"
                    onClick={handleNavClick(item.href)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="pt-6">
                <a
                  href="https://api.whatsapp.com/send?phone=916238687692"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                >
                  <Button className="w-full flex items-center justify-center gap-2 bg-white text-primary hover:bg-primary/10">
                    <MessageCircle className="h-4 w-4" />
                    Enquire Now
                  </Button>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
