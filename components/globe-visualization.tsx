"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { AnimatedTypography } from "@/components/animated-typography";

// Optimized location data - updated with Malaysia and Oman as upcoming
const locations = [
  {
    name: "Singapore",
    lat: 1.3521,
    lng: 103.8198,
    country: "Singapore",
    status: "upcoming",
  },
  { name: "Bahrain", lat: 26.0667, lng: 50.5577, country: "Bahrain" },
  {
    name: "Dubai",
    lat: 25.2048,
    lng: 55.2708,
    country: "UAE",
    status: "upcoming",
  },
  { name: "India", lat: 20.5937, lng: 78.9629, country: "India" },
  { name: "UAE", lat: 23.4241, lng: 53.8478, country: "UAE" },
  {
    name: "Malaysia",
    lat: 4.2105,
    lng: 101.9758,
    country: "Malaysia",
    status: "upcoming",
  },
  {
    name: "Oman",
    lat: 21.4735,
    lng: 55.9754,
    country: "Oman",
    status: "upcoming",
  },
];

export function GlobeVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Separate refs for different states
  const isDragging = useRef(false);
  const lastMouseX = useRef(0);

  // Calculate the center longitude of all locations to start from the right position
  const calculateCenterLongitude = () => {
    const longitudes = locations.map((loc) => loc.lng);
    const avgLng =
      longitudes.reduce((sum, lng) => sum + lng, 0) / longitudes.length;
    // Convert to radians and adjust for proper positioning
    return -((avgLng * Math.PI) / 180) + Math.PI / 2;
  };

  const rotation = useRef(calculateCenterLongitude()); // Start showing your locations centered
  const autoRotate = useRef(true);
  const isHoveringMarker = useRef(false);
  const currentHoveredLocation = useRef<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || isLoading) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const setCanvasDimensions = () => {
      const container = canvas.parentElement;
      if (!container) return;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };

    setCanvasDimensions();
    window.addEventListener("resize", setCanvasDimensions);

    // Globe parameters
    const globeRadius = Math.min(canvas.width, canvas.height) * 0.42;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    let animationFrameId: number;

    // Convert lat/lng to 3D coordinates on a sphere
    const latLngTo3d = (lat: number, lng: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);

      // Adjust the initial positioning to show main locations
      const x = -radius * Math.sin(phi) * Math.cos(theta + rotation.current);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta + rotation.current);

      const scale = 1000 / (1000 - z);
      const projectedX = centerX + x * scale;
      const projectedY = centerY + y * scale;

      return { x: projectedX, y: projectedY, z };
    };

    // Check if mouse is over any marker
    const getHoveredLocation = (mouseX: number, mouseY: number) => {
      let hoveredLoc = null;
      let hoveredPoint = { x: 0, y: 0 };
      let minDistance = 30; // Detection radius

      locations.forEach((location) => {
        const point = latLngTo3d(
          location.lat,
          location.lng,
          globeRadius * 1.02
        );
        if (point.z < 0) return; // Skip markers on back side

        const distance = Math.sqrt(
          Math.pow(mouseX - point.x, 2) + Math.pow(mouseY - point.y, 2)
        );
        if (distance < minDistance) {
          hoveredLoc = location.name;
          hoveredPoint = { x: point.x, y: point.y };
          minDistance = distance;
        }
      });

      return { location: hoveredLoc, point: hoveredPoint };
    };

    // Draw the globe
    const drawGlobe = () => {
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw globe background
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        globeRadius
      );
      gradient.addColorStop(0, "rgba(240, 240, 255, 1)");
      gradient.addColorStop(1, "rgba(220, 220, 240, 1)");
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw grid lines (longitude)
      for (let i = 0; i < 12; i++) {
        const lng = i * 30 - 180;
        ctx.beginPath();
        for (let lat = -80; lat <= 80; lat += 10) {
          const point = latLngTo3d(lat, lng, globeRadius);
          if (lat === -80) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        }
        ctx.strokeStyle = "rgba(180, 180, 220, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw grid lines (latitude)
      for (let i = 0; i < 9; i++) {
        const lat = i * 20 - 80;
        ctx.beginPath();
        for (let lng = -180; lng <= 180; lng += 10) {
          const point = latLngTo3d(lat, lng, globeRadius);
          if (lng === -180) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        }
        ctx.strokeStyle = "rgba(180, 180, 220, 0.3)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw continents
      for (let lat = -80; lat <= 80; lat += 4) {
        for (let lng = -180; lng <= 180; lng += 4) {
          const noise =
            Math.sin(lat * 0.1) * Math.cos(lng * 0.1) +
            Math.sin(lat * 0.05) * Math.cos(lng * 0.05) +
            Math.sin(lat * 0.025) * Math.cos(lng * 0.025);

          if (noise > 0.5) {
            const point = latLngTo3d(lat, lng, globeRadius);
            if (point.z < 0) continue;

            ctx.fillStyle = "rgba(150, 150, 200, 0.4)";
            ctx.fillRect(point.x, point.y, 2, 2);
          }
        }
      }

      // Draw location markers
      locations.forEach((location) => {
        const point = latLngTo3d(
          location.lat,
          location.lng,
          globeRadius * 1.02
        );
        if (point.z < 0) return;

        const markerColor =
          location.status === "upcoming"
            ? "rgba(255, 165, 0, 0.8)"
            : "rgba(255, 80, 80, 0.8)";
        const pulseColor =
          location.status === "upcoming"
            ? "rgba(255, 165, 0, 0.3)"
            : "rgba(255, 80, 80, 0.3)";

        // Draw marker
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = markerColor;
        ctx.fill();

        // Draw pulse effect
        ctx.beginPath();
        ctx.arc(
          point.x,
          point.y,
          10 + Math.sin(Date.now() * 0.005) * 4,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = pulseColor;
        ctx.fill();
      });

      // Only rotate if not dragging and not hovering over marker
      if (
        !isDragging.current &&
        !isHoveringMarker.current &&
        autoRotate.current
      ) {
        rotation.current = (rotation.current + 0.002) % (Math.PI * 2);
      }

      animationFrameId = requestAnimationFrame(drawGlobe);
    };

    // Mouse event handlers
    const handleMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const { location } = getHoveredLocation(mouseX, mouseY);

      // Only start dragging if not over a marker
      if (!location) {
        isDragging.current = true;
        lastMouseX.current = e.clientX;
        autoRotate.current = false;
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      // Resume auto-rotation after a delay
      setTimeout(() => {
        if (!isHoveringMarker.current) {
          autoRotate.current = true;
        }
      }, 1000);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const { location, point } = getHoveredLocation(mouseX, mouseY);

      // Update hover state
      if (location !== currentHoveredLocation.current) {
        currentHoveredLocation.current = location;
        isHoveringMarker.current = !!location;

        // Update React state
        setHoveredLocation(location);
        if (location) {
          setTooltipPosition(point);
          autoRotate.current = false; // Stop rotation when hovering
        } else {
          // Resume rotation when not hovering
          setTimeout(() => {
            if (!isHoveringMarker.current && !isDragging.current) {
              autoRotate.current = true;
            }
          }, 500);
        }
      }

      // Handle dragging only if not hovering over marker
      if (isDragging.current && !isHoveringMarker.current) {
        const deltaX = e.clientX - lastMouseX.current;
        rotation.current += deltaX * 0.005;
        lastMouseX.current = e.clientX;
      }
    };

    const handleMouseLeave = () => {
      isDragging.current = false;
      isHoveringMarker.current = false;
      currentHoveredLocation.current = null;
      setHoveredLocation(null);
      autoRotate.current = true;
    };

    // Add event listeners
    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Start animation
    drawGlobe();

    // Cleanup
    return () => {
      window.removeEventListener("resize", setCanvasDimensions);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoading]);

  // Find the hovered location data
  const hoveredLocationData = locations.find(
    (loc) => loc.name === hoveredLocation
  );

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: 0.6 + i * 0.1,
      },
    }),
  };

  const globeVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, delay: 0.8 },
    },
  };

  return (
    <div ref={sectionRef} className="relative w-full overflow-hidden py-16">
      {/* Large Typography Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <AnimatedTypography
          text="GLOBAL"
          className="absolute -left-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-gray-200 opacity-30 sm:text-[20rem]"
        />
      </div>
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left side content */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            <motion.h2
              variants={itemVariants}
              className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              Global Presence, <br />
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Local Expertise
              </span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="mb-8 text-lg text-gray-600"
            >
              With offices and partners across multiple countries, SN Tech
              Business delivers technology solutions with a deep understanding
              of local markets and global best practices.
            </motion.p>

            <div className="mb-8 space-y-4">
              {[
                "24/7 support across all time zones",
                "Multilingual teams for seamless communication",
                "Compliance with regional regulations and standards",
                "Local deployment and on-site support capabilities",
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={featureVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="flex items-start"
                >
                  <CheckCircle className="mr-3 h-5 w-5 text-primary" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side globe */}
          <motion.div
            variants={globeVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="h-[600px] w-full"
          >
            {isLoading ? (
              <div className="flex h-full items-center justify-center">
                <div className="h-16 w-16 animate-spin rounded-full border-b-2 border-t-2 border-primary"></div>
              </div>
            ) : (
              <div className="relative h-full w-full">
                <canvas
                  ref={canvasRef}
                  className="h-full w-full cursor-grab active:cursor-grabbing"
                />
                {/* Tooltip for location details */}
                {hoveredLocation && hoveredLocationData && (
                  <div
                    className="absolute z-20 rounded-lg bg-white px-4 py-2 shadow-lg transition-opacity duration-200 pointer-events-none"
                    style={{
                      left: `${tooltipPosition.x}px`,
                      top: `${tooltipPosition.y - 50}px`,
                      transform: "translateX(-50%)",
                    }}
                  >
                    <p className="font-bold text-gray-900">
                      {hoveredLocationData.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {hoveredLocationData.country}
                    </p>
                    {hoveredLocationData.status === "upcoming" && (
                      <p className="text-xs text-primary font-medium mt-1">
                        Upcoming
                      </p>
                    )}
                  </div>
                )}
                <div className="absolute bottom-4 left-0 right-0 text-center text-sm text-gray-500">
                  Hover over markers to see location details • Click and drag to
                  rotate
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
