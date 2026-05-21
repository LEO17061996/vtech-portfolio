"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Nguyễn Văn Minh",
    role: "Kỹ sư Automation - Samsung Electronics",
    content:
      "Khóa học PLC Siemens rất thực tế, giảng viên có nhiều kinh nghiệm thực tế tại nhà máy. Sau khóa học tôi đã tự tin vận hành và lập trình hệ thống mới.",
    rating: 5,
    color: "#3b82f6",
  },
  {
    name: "Trần Thị Hương",
    role: "Production Manager - Foxconn Vietnam",
    content:
      "VTech đã triển khai hệ thống vision kiểm tra cho dây chuyền SMT của chúng tôi. Tỷ lệ lỗi giảm đáng kể, ROI thu hồi trong 6 tháng.",
    rating: 5,
    color: "#8b5cf6",
  },
  {
    name: "Lê Quốc Đạt",
    role: "Maintenance Engineer - Vinamilk",
    content:
      "Đội ngũ support rất nhanh và tận tâm. Hệ thống SCADA VTech cài đặt cho nhà máy chúng tôi đã chạy ổn định hơn 2 năm không có sự cố lớn.",
    rating: 5,
    color: "#ec4899",
  },
  {
    name: "Phạm Hoàng Anh",
    role: "R&D Engineer - Bosch Vietnam",
    content:
      "Khóa Machine Vision với Cognex rất chuyên sâu, nội dung cập nhật theo xu hướng mới nhất. Highly recommend cho các bạn kỹ sư muốn nâng cao kỹ năng.",
    rating: 5,
    color: "#3b82f6",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 relative bg-white/[0.02]"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-wider uppercase">
            Đánh giá
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Khách hàng{" "}
            <span className="gradient-text">nói gì về chúng tôi</span>
          </h2>
        </motion.div>

        {/* Slider */}
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden min-h-[300px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <div className="text-center">
                  <Quote
                    className="w-12 h-12 mx-auto mb-6 opacity-20"
                    style={{ color: testimonials[current].color }}
                  />

                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: testimonials[current].rating }).map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        />
                      ),
                    )}
                  </div>

                  <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-8 italic">
                    &ldquo;{testimonials[current].content}&rdquo;
                  </p>

                  {/* Avatar & Name */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg mb-3"
                      style={{
                        background: `linear-gradient(135deg, ${testimonials[current].color}, ${testimonials[current].color}88)`,
                      }}
                    >
                      {testimonials[current].name.charAt(0)}
                    </div>
                    <h4 className="text-white font-semibold">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-white/40 text-sm">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? "w-8 bg-gradient-to-r from-primary to-secondary"
                      : "w-2 bg-white/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
