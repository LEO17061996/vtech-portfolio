"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Video,
  MessageCircle,
  Mail,
  ArrowUp,
} from "lucide-react";

const footerLinks = {
  "Dịch vụ": [
    "PC Control",
    "Machine Vision",
    "PLC/HMI",
    "IoT Solutions",
    "SCADA",
  ],
  "Đào tạo": [
    "Khóa PLC Siemens",
    "Khóa Machine Vision",
    "Khóa IoT Industrial",
    "Khóa PC Control C#",
  ],
  "Liên kết": ["Về chúng tôi", "Portfolio", "Blog", "Tuyển dụng", "FAQ"],
};

const socials = [
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: Video, href: "#", label: "YouTube" },
  { icon: MessageCircle, href: "#", label: "Zalo" },
  { icon: Mail, href: "#", label: "Email" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-white/[0.02] border-t border-white/5">
      {/* Back to Top */}
      <div className="flex justify-center -mt-6">
        <motion.button
          onClick={scrollToTop}
          whileHover={{ y: -3 }}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white shadow-lg"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center font-bold text-white text-lg">
                V
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">VTech</span>{" "}
                <span className="text-white/80">Academy</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Trung tâm đào tạo lập trình PC Control & Machine Vision chuyên
              sâu, cung cấp giải pháp tự động hóa công nghiệp tại Việt Nam.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/40 hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2024 VTech Academy. All rights reserved. Developed by Leo.
          </p>
          <div className="flex gap-6 text-white/30 text-sm">
            <a href="#" className="hover:text-white transition-colors">
              Chính sách bảo mật
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Điều khoản sử dụng
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
