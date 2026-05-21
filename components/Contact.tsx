"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Globe,
  Video,
  MessageCircle,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Địa chỉ",
    value: "Quận Thủ Đức, TP. Hồ Chí Minh",
    color: "#3b82f6",
  },
  {
    icon: Phone,
    label: "Điện thoại",
    value: "0901 234 567",
    color: "#8b5cf6",
  },
  {
    icon: Mail,
    label: "Email",
    value: "contact@vtechacademy.vn",
    color: "#ec4899",
  },
];

const socials = [
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: Video, href: "#", label: "YouTube" },
  { icon: MessageCircle, href: "#", label: "Zalo" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 relative">
      {/* Background orbs */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            Liên hệ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Bắt đầu <span className="gradient-text">dự án cùng tôi</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto">
            Hãy liên hệ để được tư vấn giải pháp phù hợp nhất cho doanh
            nghiệp của bạn.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    placeholder="Nguyễn Văn A"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="email@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Số điện thoại
                </label>
                <input
                  type="tel"
                  placeholder="0901 234 567"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Nội dung
                </label>
                <textarea
                  rows={5}
                  placeholder="Mô tả yêu cầu của bạn..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                Gửi tin nhắn <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/[0.07] transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${info.color}15` }}
                >
                  <info.icon className="w-5 h-5" style={{ color: info.color }} />
                </div>
                <div>
                  <p className="text-white/40 text-sm">{info.label}</p>
                  <p className="text-white font-medium">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="pt-6 border-t border-white/5">
              <p className="text-white/40 text-sm mb-4">Kết nối với tôi</p>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick CTA */}
            <div className="gradient-border rounded-2xl p-6 text-center">
              <p className="text-white/70 text-sm mb-3">
                Cần tư vấn nhanh?
              </p>
              <a
                href="tel:0901234567"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                <Phone className="w-4 h-4" /> Gọi ngay: 0901 234 567
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
