"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Cpu,
  Eye,
  Cog,
  Monitor,
  Wifi,
  GraduationCap,
  Award,
  Users,
  FolderOpen,
  Clock,
} from "lucide-react";

const stats = [
  { icon: Clock, value: 8, suffix: "+", label: "Năm kinh nghiệm" },
  { icon: FolderOpen, value: 120, suffix: "+", label: "Dự án hoàn thành" },
  { icon: Users, value: 500, suffix: "+", label: "Học viên đào tạo" },
  { icon: Award, value: 15, suffix: "+", label: "Đối tác công nghiệp" },
];

const techs = [
  { icon: Cpu, name: "PLC/HMI", color: "#3b82f6" },
  { icon: Eye, name: "Machine Vision", color: "#8b5cf6" },
  { icon: Cog, name: "Automation", color: "#ec4899" },
  { icon: Monitor, name: "SCADA", color: "#3b82f6" },
  { icon: Wifi, name: "IoT", color: "#8b5cf6" },
  { icon: GraduationCap, name: "Training", color: "#ec4899" },
];

function Counter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative">
      {/* Background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Giới thiệu
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Về <span className="gradient-text">VTech Academy</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Avatar & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Avatar Placeholder */}
            <div className="relative w-64 h-64 mx-auto lg:mx-0 mb-8">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent p-[2px]">
                <div className="w-full h-full rounded-2xl bg-[#0a0a0a] flex items-center justify-center">
                  <div className="text-6xl font-bold gradient-text">VT</div>
                </div>
              </div>
              {/* Floating badges */}
              <motion.div
                className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-medium"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                8+ Years
              </motion.div>
              <motion.div
                className="absolute -bottom-3 -left-3 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-medium"
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 1 }}
              >
                Top Rated
              </motion.div>
            </div>

            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Với hơn 8 năm kinh nghiệm trong lĩnh vực tự động hóa công
              nghiệp, tôi chuyên cung cấp giải pháp lập trình PC Control,
              Machine Vision và đào tạo chuyên sâu cho kỹ sư tại các nhà máy
              sản xuất hàng đầu Việt Nam.
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              VTech Academy là trung tâm đào tạo và tích hợp giải pháp, đồng
              hành cùng doanh nghiệp trong hành trình chuyển đổi số và tự động
              hóa sản xuất thông minh.
            </p>
          </motion.div>

          {/* Right - Stats + Tech */}
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  custom={i}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="gradient-border p-6 rounded-2xl text-center"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-3xl font-bold gradient-text mb-1">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-white/50 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-white/80">
                Chuyên môn
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {techs.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group cursor-default"
                  >
                    <tech.icon
                      className="w-6 h-6 group-hover:scale-110 transition-transform"
                      style={{ color: tech.color }}
                    />
                    <span className="text-xs text-white/60 group-hover:text-white/80 transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
