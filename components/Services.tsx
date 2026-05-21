"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Eye,
  Cog,
  Monitor,
  Wifi,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "PC Control Programming",
    description:
      "Lập trình điều khiển PC-based cho máy móc công nghiệp, tích hợp motion control, servo, stepper với giao diện HMI chuyên nghiệp.",
    color: "#3b82f6",
  },
  {
    icon: Eye,
    title: "Machine Vision Solutions",
    description:
      "Giải pháp thị giác máy: kiểm tra chất lượng, đo lường, nhận diện, OCR/OCV sử dụng camera công nghiệp Keyence, Cognex, Basler.",
    color: "#8b5cf6",
  },
  {
    icon: Cog,
    title: "Industrial Automation",
    description:
      "Thiết kế và triển khai hệ thống tự động hóa toàn diện từ khâu lên ý tưởng, lập trình, lắp đặt đến bàn giao vận hành.",
    color: "#ec4899",
  },
  {
    icon: Monitor,
    title: "PLC/HMI Integration",
    description:
      "Lập trình PLC Siemens, Mitsubishi, Omron, Beckhoff. Thiết kế giao diện HMI/SCADA trực quan cho vận hành sản xuất.",
    color: "#3b82f6",
  },
  {
    icon: Wifi,
    title: "IoT & Smart Factory",
    description:
      "Kết nối thiết bị, thu thập dữ liệu sản xuất realtime, dashboard giám sát, tích hợp MES/ERP cho nhà máy thông minh.",
    color: "#8b5cf6",
  },
  {
    icon: GraduationCap,
    title: "Training & Consulting",
    description:
      "Đào tạo chuyên sâu lập trình PLC, Machine Vision, PC Control cho kỹ sư. Tư vấn giải pháp tự động hóa theo yêu cầu.",
    color: "#ec4899",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 lg:py-32 relative bg-white/[0.02]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary text-sm font-semibold tracking-wider uppercase">
            Dịch vụ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Giải pháp <span className="gradient-text">chuyên nghiệp</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto">
            Cung cấp đầy đủ giải pháp từ đào tạo, tư vấn đến triển khai hệ
            thống tự động hóa công nghiệp.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="gradient-border p-6 rounded-2xl group cursor-default"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${service.color}15` }}
              >
                <service.icon
                  className="w-6 h-6"
                  style={{ color: service.color }}
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <div
                className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: service.color }}
              >
                Tìm hiểu thêm <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
