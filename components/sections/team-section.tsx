"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import { AnimatedTypography } from "@/components/animated-typography";

interface TeamMemberProps {
  name: string;
  lastName: string;
  role: string;
  image: string;
  location: string;
  index: number;
}

function TeamMember({
  name,
  lastName,
  role,
  image,
  location,
  index,
}: TeamMemberProps) {
  // Fallback image in case the provided image fails to load
  const [imgSrc, setImgSrc] = useState(image);

  const handleError = () => {
    console.log(`Image failed to load: ${image}`);
    setImgSrc(`/placeholder.svg?height=350&width=300&query=person`);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: -30, y: 20 },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration: 0.6,
            type: "spring",
            stiffness: 100,
            damping: 12,
          },
        },
      }}
      className="group overflow-hidden rounded-lg bg-white/90 shadow-lg backdrop-blur-sm"
    >
      <div className="relative overflow-hidden">
        <img
          src={imgSrc || "/placeholder.svg"}
          alt={`${name} ${lastName}`}
          onError={handleError}
          className="h-[400px] w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
        />
      </div>

      <div className="p-6">
        <h3 className="mb-1 text-xl font-bold">
          <span className="text-gray-900">{name} </span>
          <span className="text-primary">{lastName}</span>
        </h3>
        <p className="mb-4 text-sm text-gray-600">{role}</p>

        <div className="flex items-center text-gray-500">
          <MapPin className="mr-2 h-4 w-4 text-primary" />
          <span className="text-sm">{location}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function TeamSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  // Update items per page based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(4);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const teamMembers = [
    {
      name: "Shanib",
      lastName: "A N",
      role: "Chairman & Managing Director",
      image: "/shanib.jpeg",
      location: "India & International",
    },
    {
      name: "Mohamed",
      lastName: "Shebeer  E",
      role: "Associate Director",
      image: "/shabeer.jpeg",
      location: "UAE",
    },
    {
      name: "Midhun",
      lastName: "K",
      role: "Executive Director",
      image: "/mithun.jpeg",
      location: "India & International",
    },
    {
      name: "Afsal",
      lastName: "K",
      role: "Channel Partner",
      image: "/afsl.jpeg",
      location: "India & International",
    },
    {
      name: "Kalesh",
      lastName: "Marar",
      role: "Channel Partner",
      image: "/kalesh.jpeg",
      location: "India & International",
    },
    {
      name: "Muneer",
      lastName: "K",
      role: "Channel Partner",
      image: "/muneer.jpeg",
      location: "India & International",
    },
    {
      name: "Mohammed",
      lastName: "Shameel",
      role: "Infra Head",
      image: "/shameel.jpeg",
      location: "India & International",
    },
    {
      name: "Arjun",
      lastName: "B Nair",
      role: "Project Manager ",
      image: "/arjun.jpeg",
      location: "India & International",
    },
    {
      name: "Nazar",
      lastName: "A P",
      role: "General Manager",
      image: "/nazar.jpeg",
      location: "Wayanad, Kerala",
    },
    {
      name: "Rahul",
      lastName: "A",
      role: " Manager IT ",
      image: "/rahul.jpeg",
      location: "India & International",
    },
    {
      name: "Jamshad",
      lastName: "K M",
      role: "HR & Administrator  ",
      image: "/jamshad.png",
      location: "India & International",
    },
    {
      name: "Prasanth",
      lastName: "Bhaskar",
      role: "Assistant Manager IT",
      image: "/prashanth.jpeg",
      location: "India & International",
    },

    {
      name: "Shinad ",
      lastName: "P R",
      role: "Software Support Engineer",
      image: "/shinad.jpeg",
      location: "India & International",
    },
    {
      name: "Anson",
      lastName: "Teny",
      role: "Software Support Engineer",
      image: "/anson.jpeg",
      location: "India & International",
    },
    {
      name: "Amal",
      lastName: "Benny",
      role: "Lead Developer",
      image: "/amal.jpeg",
      location: "Wayanad, Kerala",
    },
    {
      name: "Aysha",
      lastName: "Shermin",
      role: "Software Developer",
      image: "/aysha.jpeg",
      location: "Wayanad, Kerala",
    },
    {
      name: "Fathima",
      lastName: "Nermin",
      role: "Software Developer",
      image: "/fathima.jpeg",
      location: "Wayanad, Kerala",
    },
    {
      name: "Ramshida",
      lastName: "N",
      role: "Software Support Engineer",
      image: "/ramshida.jpeg",
      location: "Wayanad, Kerala",
    },
    {
      name: "Athira",
      lastName: "Unnikrishnan",
      role: "Digital Marketing Expert",
      image: "/athi.jpeg",
      location: "Wayanad, Kerala",
    },
  ];

  // Calculate total pages
  const totalPages = Math.ceil(teamMembers.length / itemsPerPage);

  // Get current items
  const currentItems = teamMembers.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  // Main container variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  };

  // Heading variants
  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Subheading variants with delay
  const subheadingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  // Team cards container variants
  const cardsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4, // Start after headings are visible
      },
    },
  };

  // Handle page change
  const goToPage = (pageIndex: number) => {
    setCurrentPage(pageIndex);
  };

  return (
    <section
      ref={sectionRef}
      id="team"
      className="relative overflow-hidden py-24"
      style={{
        background:
          "linear-gradient(135deg, #f5f7ff 0%, #eef1ff 25%, #e8eaff 50%, #f0e7ff 75%, #f5e9ff 100%)",
      }}
    >
      {/* Large Typography Background - Moved to right */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatedTypography
          text="TEAM"
          className="absolute -right-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-white opacity-50 sm:text-[20rem]"
          fromRight={true}
        />
      </div>

      <motion.div
        className="container relative z-10 mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="mb-12 max-w-2xl">
          <motion.h2
            className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
            variants={headingVariants}
          >
            Meet Our <br />
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Expert Team
            </span>
          </motion.h2>

          <motion.p
            className="text-lg text-gray-600"
            variants={subheadingVariants}
          >
            Our diverse team of technology experts brings together decades of
            experience across various industries. We're passionate about solving
            complex business challenges through innovative technology solutions.
          </motion.p>
        </div>

        {/* Simple grid without AnimatePresence for more reliable rendering */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {currentItems.map((member, index) => (
            <TeamMember
              key={`${member.name}-${member.lastName}-${currentPage}-${index}`}
              name={member.name}
              lastName={member.lastName}
              role={member.role}
              image={member.image}
              location={member.location}
              index={index}
            />
          ))}
        </div>

        {/* Pagination dots */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center space-x-3">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToPage(index)}
                className={`h-4 w-4 rounded-full transition-all duration-300 ${
                  currentPage === index
                    ? "bg-primary scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to page ${index + 1}`}
                aria-current={currentPage === index ? "true" : "false"}
              />
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
