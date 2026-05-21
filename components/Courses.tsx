"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, BarChart3, Users } from "lucide-react";

const categories = ["Tất cả", "PLC/HMI", "Vision", "IoT", "PC Control"];

const courses = [
  {
    title: "Lập trình PLC Siemens S7-1500",
    category: "PLC/HMI",
    duration: "40 giờ",
    level: "Cơ bản - Nâng cao",
    students: 120,
    price: "8.500.000đ",
    color: "#3b82f6",
    description:
      "Từ cơ bản đến nâng cao, thực hành trực tiếp trên thiết bị thật. Bao gồm TIA Portal, HMI, PROFINET.",
  },
  {
    title: "Machine Vision với Cognex",
    category: "Vision",
    duration: "32 giờ",
    level: "Trung cấp",
    students: 85,
    price: "12.000.000đ",
    color: "#8b5cf6",
    description:
      "Thị giác máy công nghiệp: setup camera, calibration, pattern matching, OCR, đo lường với Cognex In-Sight.",
  },
  {
    title: "IoT Industrial - MQTT & Node-RED",
    category: "IoT",
    duration: "24 giờ",
    level: "Trung cấp",
    students: 65,
    price: "6.500.000đ",
    color: "#ec4899",
    description:
      "Kết nối PLC với cloud, tạo dashboard giám sát realtime, thu thập dữ liệu OEE, cảnh báo tự động.",
  },
  {
    title: "PC Control với C# & .NET",
    category: "PC Control",
    duration: "48 giờ",
    level: "Nâng cao",
    students: 70,
    price: "15.000.000đ",
    color: "#3b82f6",
    description:
      "Lập trình ứng dụng điều khiển máy: giao tiếp serial, TCP/IP, motion control, tích hợp camera & database.",
  },
  {
    title: "Lập trình HMI Weintek & Proface",
    category: "PLC/HMI",
    duration: "20 giờ",
    level: "Cơ bản",
    students: 95,
    price: "5.000.000đ",
    color: "#8b5cf6",
    description:
      "Thiết kế giao diện HMI chuyên nghiệp, kết nối đa hãng PLC, alarm, recipe, data logging, remote access.",
  },
  {
    title: "Keyence Vision System",
    category: "Vision",
    duration: "28 giờ",
    level: "Trung cấp - Nâng cao",
    students: 55,
    price: "14.000.000đ",
    color: "#ec4899",
    description:
      "Hệ thống thị giác Keyence CV-X / XG-X: setup, programming, tích hợp PLC, ứng dụng kiểm tra sản phẩm.",
  },
];

export default function Courses() {
  const [active, setActive] = useState("Tất cả");

  const filtered =
    active === "Tất cả"
      ? courses
      : courses.filter((c) => c.category === active);

  return (
    <section id="courses" className="py-24 lg:py-32 relative">
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-secondary/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">
            Đào tạo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Khóa học <span className="gradient-text">chuyên sâu</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto">
            Các khóa học được thiết kế bài bản, thực hành 80% trên thiết bị
            thật tại xưởng.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === cat
                  ? "bg-gradient-to-r from-primary to-secondary text-white"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Course Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((course, i) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="gradient-border rounded-2xl overflow-hidden group"
              >
                {/* Color Bar */}
                <div
                  className="h-1 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${course.color}, transparent)`,
                  }}
                />

                <div className="p-6">
                  {/* Category Badge */}
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                    style={{
                      backgroundColor: `${course.color}15`,
                      color: course.color,
                    }}
                  >
                    {course.category}
                  </span>

                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">
                    {course.description}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-white/40 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <BarChart3 className="w-3.5 h-3.5" /> {course.level}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {course.students}
                    </span>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span
                      className="text-lg font-bold"
                      style={{ color: course.color }}
                    >
                      {course.price}
                    </span>
                    <button className="px-4 py-2 rounded-lg bg-white/5 text-white/70 text-sm hover:bg-white/10 transition-colors">
                      Chi tiết
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
