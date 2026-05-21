"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { ChevronDown } from "lucide-react";

const roles = [
  "PC Control Engineer",
  "Machine Vision Expert",
  "Industrial Automation Specialist",
  "PLC/HMI Programmer",
  "IoT Solutions Architect",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [engineReady, setEngineReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setEngineReady(true));
  }, []);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentRole.slice(0, text.length + 1));
          if (text.length + 1 === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setText(currentRole.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 30 : 80,
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  const particlesOptions = useMemo(
    () => ({
      fullScreen: false as const,
      particles: {
        number: { value: 60, density: { enable: true } },
        color: { value: ["#3b82f6", "#8b5cf6", "#ec4899"] },
        shape: { type: "circle" as const },
        opacity: { value: { min: 0.1, max: 0.4 } },
        size: { value: { min: 1, max: 3 } },
        move: {
          enable: true,
          speed: 0.8,
          direction: "none" as const,
          outModes: { default: "out" as const },
        },
        links: {
          enable: true,
          distance: 150,
          color: "#3b82f6",
          opacity: 0.15,
          width: 1,
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" as const },
        },
        modes: {
          grab: { distance: 200, links: { opacity: 0.3 } },
        },
      },
    }),
    [],
  );

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle Background */}
      {engineReady && (
        <div className="absolute inset-0">
          <Particles
            id="tsparticles"
            options={particlesOptions}
            className="w-full h-full"
          />
        </div>
      )}

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-float" />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] animate-float"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-[100px] animate-float"
        style={{ animationDelay: "3s" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-white/70 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Sẵn sàng nhận dự án mới
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          Xin chào, tôi là{" "}
          <span className="gradient-text">VTech</span>
          <br />
          <span className="text-3xl sm:text-4xl md:text-5xl text-white/80 mt-2 block">
            {text}
            <span className="animate-blink text-primary">|</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10"
        >
          Chuyên gia đào tạo lập trình PC Control, Machine Vision và cung cấp
          giải pháp tự động hóa công nghiệp toàn diện cho nhà máy tại Việt Nam.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#projects"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 animate-pulse-glow"
          >
            Xem Portfolio
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full glass text-white font-semibold text-lg hover:bg-white/10 transition-all hover:scale-105"
          >
            Liên hệ tôi
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1.5 },
          y: { repeat: Infinity, duration: 2 },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/70 transition-colors"
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  );
}
