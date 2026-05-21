"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Tag } from "lucide-react";

const projectCategories = [
  "Tất cả",
  "Machine Vision",
  "PC Control",
  "PLC/HMI",
  "IoT",
];

const projects = [
  {
    title: "Hệ thống kiểm tra chất lượng PCB",
    category: "Machine Vision",
    image: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    description:
      "Thiết kế hệ thống AOI kiểm tra bo mạch PCB tốc độ cao sử dụng camera Cognex, phát hiện lỗi hàn, thiếu linh kiện, lệch vị trí với độ chính xác 99.8%.",
    techs: ["Cognex In-Sight", "C#", "SQL Server", "PLC Siemens"],
    results: "Giảm 95% lỗi lọt, tăng năng suất 40%",
  },
  {
    title: "Điều khiển Robot Pick & Place",
    category: "PC Control",
    image: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
    description:
      "Lập trình PC-based điều khiển robot SCARA pick & place tích hợp vision guidance cho dây chuyền đóng gói tự động.",
    techs: ["C# WPF", "Motion Control", "Keyence Camera", "EtherCAT"],
    results: "Cycle time 0.8s/sản phẩm, hoạt động 24/7",
  },
  {
    title: "Hệ thống SCADA nhà máy nước",
    category: "PLC/HMI",
    image: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)",
    description:
      "Thiết kế hệ thống SCADA giám sát và điều khiển toàn bộ quy trình xử lý nước thải cho nhà máy công suất 10.000m³/ngày.",
    techs: ["Siemens S7-1500", "WinCC", "PROFINET", "VPN Remote"],
    results: "Vận hành tự động 90%, giảm nhân lực 60%",
  },
  {
    title: "Smart Factory Dashboard",
    category: "IoT",
    image: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
    description:
      "Xây dựng hệ thống thu thập dữ liệu OEE realtime từ 50+ máy CNC, hiển thị dashboard web, cảnh báo Telegram tự động.",
    techs: ["Node-RED", "MQTT", "InfluxDB", "Grafana", "React"],
    results: "OEE tăng từ 65% lên 82% sau 3 tháng",
  },
  {
    title: "Hệ thống đo lường kích thước 3D",
    category: "Machine Vision",
    image: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
    description:
      "Đo lường kích thước 3D sản phẩm ép nhựa sử dụng laser triangulation và camera line-scan, độ chính xác ±0.02mm.",
    techs: ["Keyence LJ-X", "C++", "OpenCV", "Beckhoff TwinCAT"],
    results: "Thay thế đo thủ công, giảm 80% thời gian QC",
  },
  {
    title: "Dây chuyền đóng gói tự động",
    category: "PLC/HMI",
    image: "linear-gradient(135deg, #ec4899 0%, #3b82f6 100%)",
    description:
      "Tích hợp hệ thống đóng gói tự động: cân, chiết, đóng nắp, dán nhãn, in date cho nhà máy thực phẩm.",
    techs: ["Mitsubishi iQ-R", "GOT2000", "Servo", "Vision"],
    results: "Năng suất 60 sản phẩm/phút, chính xác ±0.5g",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("Tất cả");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  const filtered =
    activeFilter === "Tất cả"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-24 lg:py-32 relative bg-white/[0.02]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Dự án <span className="gradient-text">tiêu biểu</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto">
            Một số dự án đã triển khai thành công tại các nhà máy sản xuất.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat
                  ? "bg-gradient-to-r from-primary to-secondary text-white"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedProject(project)}
                className="gradient-border rounded-2xl overflow-hidden cursor-pointer group"
              >
                {/* Image Placeholder */}
                <div
                  className="h-48 flex items-center justify-center relative overflow-hidden"
                  style={{ background: project.image }}
                >
                  <span className="text-white/30 text-6xl font-bold">
                    {project.category.charAt(0)}
                  </span>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-medium flex items-center gap-2">
                      Xem chi tiết <ExternalLink className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <span className="text-xs text-primary font-medium">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-1 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-white/40 text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#111] rounded-2xl border border-white/10 overflow-hidden"
            >
              {/* Header Image */}
              <div
                className="h-48 flex items-center justify-center"
                style={{ background: selectedProject.image }}
              >
                <span className="text-white/20 text-8xl font-bold">
                  {selectedProject.category.charAt(0)}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-primary text-sm font-medium">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-white/40 hover:text-white p-1"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <p className="text-white/60 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {/* Techs */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-white/80 mb-2 flex items-center gap-2">
                    <Tag className="w-4 h-4" /> Công nghệ sử dụng
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techs.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/5 text-white/60 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                  <h4 className="text-sm font-semibold text-primary mb-1">
                    Kết quả đạt được
                  </h4>
                  <p className="text-white/70">{selectedProject.results}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
