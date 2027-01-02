import { motion } from "framer-motion";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import {
  MapPin,
  Phone,
  Clock,
  Facebook,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Địa Chỉ",
    value: "157-159-161 Xô Viết Nghệ Tĩnh, Đà Nẵng",
    sub: "TP. Đà Nẵng",
  },
  {
    icon: Phone,
    label: "Hotline",
    value: "[0935 790 790 - 0794 356 789 (Mr. Hoàng)]",
    sub: "0935 790 790 - 0794 356 789 (Mr. Hoàng)",
  },
  {
    icon: Clock,
    label: "Giờ Mở Cửa",
    value: "Thứ 2 –Chủ Nhật",
    sub: "8:00 – 18:00",
  },
];

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: MessageCircle, label: "Zalo", href: "#" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1], delay: i * 0.08 },
  }),
};

export default function Contact() {
  const [ref, inView] = useScrollReveal();

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ background: "#FFFFFF", borderTop: "1px solid #E5E5E5" }}
    >
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} custom={0} className="mb-14">
            <p className="section-label mb-3">Liên Hệ</p>
            <h2 className="section-heading max-w-2xl">
              Sẵn Sàng Nâng Cấp
              <br />
              <span className="text-brand-accent">Chiếc Xe Của Bạn?</span>
            </h2>
            <span className="accent-line" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
            {/* Left */}
            <div className="space-y-6">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    custom={i + 1}
                    className="flex items-start gap-4 p-5"
                    style={{
                      background: "#F5F5F5",
                      border: "1px solid #E5E5E5",
                    }}
                  >
                    <div
                      className="w-10 h-10 flex items-center justify-center shrink-0"
                      style={{
                        background: "rgba(215,25,32,0.1)",
                        border: "1px solid rgba(215,25,32,0.2)",
                      }}
                    >
                      <Icon size={18} className="text-brand-accent" />
                    </div>
                    <div>
                      <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-brand-muted mb-1">
                        {item.label}
                      </p>
                      <p className="text-[#1A1A1A] font-semibold">{item.value}</p>
                      <p className="text-brand-muted text-sm">{item.sub}</p>
                    </div>
                  </motion.div>
                );
              })}

              {/* Social */}
              <motion.div variants={fadeUp} custom={4}>
                <p className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-brand-muted mb-4">
                  Mạng Xã Hội
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        className="flex items-center gap-2.5 px-4 py-3 text-brand-muted hover:text-brand-accent transition-all duration-300"
                        style={{ border: "1px solid #E5E5E5" }}
                      >
                        <Icon size={16} />
                        <span className="font-display text-sm font-semibold tracking-wide">
                          {link.label}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Map placeholder */}
              <motion.div
                variants={fadeUp}
                custom={5}
                className="aspect-video flex items-center justify-center"
                style={{ background: "#F5F5F5", border: "1px solid #E5E5E5" }}
              >
                <div className="text-center">
                  <MapPin
                    size={32}
                    className="text-brand-accent mx-auto mb-3"
                  />
                  <p className="text-brand-muted text-sm font-display tracking-wide">
                    Google Maps – sẽ cập nhật địa chỉ thực tế
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right */}
            <motion.div
              variants={fadeUp}
              custom={2}
              className="flex flex-col justify-center gap-8"
            >
              <div className="p-8 md:p-12" style={{ background: "#D71920" }}>
                <p
                  className="font-display font-black text-white leading-tight mb-4"
                  style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
                >
                  Liên hệ ngay để được tư vấn miễn phí
                </p>
                <p className="text-white/85 leading-relaxed mb-8">
                  Đội ngũ SaiGon Auto Art sẵn sàng lắng nghe và đề xuất giải pháp
                  phù hợp nhất với xe và ngân sách của bạn.
                </p>
                <a
                  href="tel:+84000000000"
                  className="inline-flex items-center gap-3 bg-white font-display font-bold tracking-widest uppercase text-sm px-7 py-4 hover:bg-white/90 transition-colors duration-300"
                  style={{ color: "#D71920" }}
                >
                  <Phone size={16} />
                  GỌI NGAY
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="p-6" style={{ border: "1px solid #E5E5E5" }}>
                <p className="font-display font-semibold text-[#1A1A1A] mb-3">
                  Tại sao chọn SaiGon Auto Art?
                </p>
                <ul className="space-y-2 text-brand-muted text-sm">
                  {[
                    "Tư vấn miễn phí, không ép uổng",
                    "Báo giá minh bạch trước khi thực hiện",
                    "Vật liệu cao cấp, bảo hành rõ ràng",
                    "Tiến độ đúng hẹn, thông báo tiến trình",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        className="w-1 h-1 rounded-full shrink-0"
                        style={{ background: "#D71920" }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
