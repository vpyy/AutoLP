import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  ShieldCheck,
  Wrench,
  BadgeCheck,
  Users,
  Gem,
  HeartHandshake,
} from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import SectionTitle from "../components/common/SectionTitle";
import { CONTACT_INFO } from "../data/contact";
import { SEO_CONFIG } from "../utils/seoConfig";
import sgaaLogo from "../data/sgaa_logo.png";

// ── Images ────────────────────────────────────────────────────────────────────
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=85";
const ABOUT_MAIN =
  "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1000&q=80";
const ABOUT_INSET = sgaaLogo;
const STRIP_IMGS = [
  {
    src: "https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=800&q=80",
    alt: "Dán PPF bảo vệ sơn xe",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    alt: "Nâng cấp nội thất da cao cấp",
  },
  {
    src: "https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=800&q=80",
    alt: "Xe thể thao sau khi nâng cấp",
  },
];

// ── Process steps ──────────────────────────────────────────────────────────────
const PROCESS_STEPS = [
  {
    num: "01",
    title: "Tiếp Nhận Nhu Cầu",
    desc: "Khách hàng cung cấp thông tin xe và mục tiêu nâng cấp. Chúng tôi lắng nghe kỹ trước khi tư vấn bất kỳ hạng mục nào.",
  },
  {
    num: "02",
    title: "Kiểm Tra & Tư Vấn",
    desc: "Kiểm tra trực tiếp tình trạng xe, đề xuất giải pháp phù hợp và báo giá chi tiết, minh bạch trước khi thực hiện.",
  },
  {
    num: "03",
    title: "Tiến Hành Thi Công",
    desc: "Kỹ thuật viên thực hiện đúng hạng mục đã thống nhất, cập nhật tiến độ định kỳ, không phát sinh chi phí ngoài cam kết.",
  },
  {
    num: "04",
    title: "Kiểm Tra & Bàn Giao",
    desc: "Kiểm tra kết quả kỹ lưỡng trước khi giao xe. Hướng dẫn chăm sóc và cung cấp bảo hành dịch vụ rõ ràng bằng văn bản.",
  },
];

// ── Why choose us ──────────────────────────────────────────────────────────────
const WHY_US = [
  {
    icon: ShieldCheck,
    title: "Vật Liệu Chính Hãng 100%",
    body: "Chúng tôi chỉ sử dụng sản phẩm chính hãng từ V-KOOL, 3M, Protec, Eckwrap và các thương hiệu quốc tế uy tín. Mỗi vật tư đều có chứng từ xuất xứ rõ ràng, khách hàng có thể kiểm chứng trực tiếp trước khi thi công.",
  },
  {
    icon: Wrench,
    title: "Kỹ Thuật Viên Lành Nghề",
    body: "Đội ngũ thợ được đào tạo bài bản và tích lũy kinh nghiệm qua hàng trăm xe thực tế. Mỗi hạng mục đều có người phụ trách chuyên biệt – không để thợ mới thực hành trên xe của khách.",
  },
  {
    icon: BadgeCheck,
    title: "Báo Giá Minh Bạch, Không Phát Sinh",
    body: "Toàn bộ chi phí được thống nhất và xác nhận bằng văn bản trước khi khởi công. Chúng tôi cam kết không tự ý thêm hạng mục hoặc điều chỉnh giá giữa chừng mà không có sự đồng ý của chủ xe.",
  },
  {
    icon: Gem,
    title: "Tỉ Mỉ Từng Chi Tiết",
    body: 'Tiêu chuẩn thi công của chúng tôi không có "tạm được". Từ đường cắt PPF, góc dán decal đến đường chỉ may ghế – mọi thứ đều được kiểm tra kỹ trước khi bàn giao. Xe chưa đạt sẽ được làm lại đến khi đúng.',
  },
  {
    icon: HeartHandshake,
    title: "Bảo Hành Rõ Ràng Bằng Văn Bản",
    body: "Mỗi dịch vụ đi kèm phiếu bảo hành ghi rõ nội dung, thời hạn và điều kiện. Khách hàng có thể quay lại kiểm tra, bảo dưỡng hoặc khiếu nại trong thời gian bảo hành mà không phát sinh chi phí.",
  },
  {
    icon: Users,
    title: "Đồng Hành Sau Bàn Giao",
    body: "Chúng tôi không biến mất sau khi nhận tiền. Đội ngũ hỗ trợ luôn sẵn sàng giải đáp thắc mắc, hướng dẫn chăm sóc và xử lý nhanh nếu có vấn đề phát sinh trong quá trình sử dụng dịch vụ.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.13, delayChildren: 0.2 },
    },
  };
  const line = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[600px] overflow-hidden"
    >
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <img
          src={HERO_IMAGE}
          alt="SaiGon AutoArt – nâng cấp xe chuyên nghiệp tại TP.Đà Nẵng"
          className="w-full h-full object-cover object-center"
          fetchpriority="high"
          decoding="async"
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.80), rgba(0,0,0,0.35), rgba(0,0,0,0.1))",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 h-full flex items-center"
      >
        <div className="container-custom w-full">
          <motion.div
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p variants={line} className="section-label mb-4">
              Sài Gòn Auto Art - King Wrap Đà Nẵng
            </motion.p>
            <motion.h1
              variants={line}
              className="font-display font-black text-white leading-[0.93] mb-1"
              style={{ fontSize: "clamp(3rem, 7.5vw, 7rem)" }}
            >
              SAIGON <span style={{ color: "#D71920" }}>AUTOART</span>
            </motion.h1>
            <motion.p
              variants={line}
              className="font-display font-semibold text-white/75 tracking-[0.28em] uppercase text-sm md:text-base mb-6"
            >
              Nội /ngoại thất ô tô, độ loa, độ đèn, lên đồ chơi xe hơi chính
              hãng.
            </motion.p>
            <motion.p
              variants={line}
              className="text-[#A3A3A3] text-base md:text-lg max-w-lg leading-relaxed mb-10"
            >
              Chuyên nâng cấp, bảo vệ và hoàn thiện trải nghiệm ô tô tại Đà
              Nẵng. Từ phim cách nhiệt, PPF đến âm thanh và nội thất cao cấp.
            </motion.p>
            <motion.div variants={line} className="flex flex-wrap gap-4">
              <Link to="/dich-vu" className="btn-primary">
                KHÁM PHÁ DỊCH VỤ
              </Link>
              <Link to="/lien-he" className="btn-ghost">
                LIÊN HỆ TƯ VẤN
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/40"
      >
        <span className="font-display text-xs tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>

      <div
        className="absolute bottom-0 left-0 right-0 h-28 z-10"
        style={{ background: "linear-gradient(to top, #101010, transparent)" }}
      />
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section className="section-padding" style={{ background: "#101010" }}>
      <div className="container-custom">
        {/* Main 2-col layout */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center mb-16">
          {/* Images */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75 }}
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              <img
                src={ABOUT_MAIN}
                alt="Không gian xưởng SaiGon AutoArt – chuyên nghiệp, sạch sẽ"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.45), transparent)",
                }}
              />
            </div>
            <div
              className="absolute -bottom-6 -right-4 md:-right-6 w-2/5 overflow-hidden aspect-square rounded-full"
              style={{ border: "4px solid #101010" }}
            >
              <img
                src={ABOUT_INSET}
                alt="Logo SaiGon AutoArt"
                className="w-full h-full object-contain bg-white"
                loading="lazy"
              />
            </div>
            <div
              className="absolute top-6 -left-3 w-1 h-20"
              style={{ background: "#D71920" }}
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="pt-8 lg:pt-0"
          >
            <SectionTitle
              label="Giới Thiệu"
              title="SaiGon AutoArt –"
              titleAccent="Nơi Xe Trở Thành Tác Phẩm"
              className="mb-7"
            />

            <p className="leading-[1.85] mb-5" style={{ color: "#A3A3A3" }}>
              SaiGon AutoArt ra đời từ niềm đam mê thực sự với ô tô và khát vọng
              mang đến không gian dịch vụ nâng cấp xe{" "}
              <span className="text-white font-medium">
                chuyên nghiệp, minh bạch và đáng tin cậy
              </span>{" "}
              tại TP.Đà Nẵng. Chúng tôi tin rằng mỗi chiếc xe đều xứng đáng được
              chăm sóc đúng cách – không phải theo kiểu làm cho xong, mà là làm
              để chủ xe thực sự hài lòng và yên tâm khi lăn bánh.
            </p>

            <p className="leading-[1.85] mb-5" style={{ color: "#A3A3A3" }}>
              Chúng tôi không chạy theo số lượng. Mỗi xe vào xưởng đều được{" "}
              <span className="text-white font-medium">
                kiểm tra kỹ, tư vấn thẳng thắn
              </span>{" "}
              và thi công đúng những gì đã cam kết. Vật liệu luôn chính hãng, có
              chứng từ rõ ràng – không dùng hàng thay thế mà không thông báo,
              không phát sinh chi phí giữa chừng.
            </p>

            <p className="leading-[1.85] mb-10" style={{ color: "#A3A3A3" }}>
              Từ dán phim cách nhiệt, PPF bảo vệ sơn, wrap đổi màu đến nâng cấp
              âm thanh, nội thất và khung gầm –
              <span className="text-white font-medium">
                {" "}
                SaiGon AutoArt phục vụ mọi nhu cầu nâng cấp xe
              </span>{" "}
              với cùng một tiêu chuẩn: tỉ mỉ, trung thực và bảo hành đầy đủ.
            </p>

            <Link to="/dich-vu" className="btn-primary inline-flex">
              XEM DỊCH VỤ
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>

        {/* Photo strip */}
        <motion.div
          className="grid grid-cols-3 gap-3 mt-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          {STRIP_IMGS.map((img, i) => (
            <div
              key={i}
              className="overflow-hidden aspect-[4/3]"
              style={{ border: "1px solid #2A2A2A" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ── Why choose us ──────────────────────────────────────────────────────────────
function WhyUs() {
  return (
    <section className="section-padding" style={{ background: "#1C1C1C" }}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <SectionTitle
            label="Lý Do Chọn Chúng Tôi"
            title="Tại Sao Nên Chọn"
            titleAccent="SaiGon AutoArt?"
            subtitle="Chúng tôi không yêu cầu bạn tin ngay. Hãy để những cam kết dưới đây tự nói lên điều đó."
          />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="p-7 group transition-colors duration-300"
                style={{ background: "#101010", border: "1px solid #2A2A2A" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(215,25,32,0.35)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "#2A2A2A")
                }
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 flex items-center justify-center mb-5 transition-colors duration-300"
                  style={{
                    background: "rgba(215,25,32,0.08)",
                    border: "1px solid rgba(215,25,32,0.2)",
                  }}
                >
                  <Icon size={22} style={{ color: "#D71920" }} />
                </div>

                <h3 className="font-display font-bold text-white text-lg mb-3 leading-snug group-hover:text-[#D71920] transition-colors duration-300">
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-[1.8]"
                  style={{ color: "#A3A3A3" }}
                >
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: "rgba(215,25,32,0.06)",
            border: "1px solid rgba(215,25,32,0.2)",
          }}
        >
          <div>
            <p className="font-display font-bold text-white text-xl md:text-2xl mb-1">
              Vẫn còn băn khoăn?
            </p>
            <p className="text-sm" style={{ color: "#A3A3A3" }}>
              Đội ngũ SaiGon AutoArt sẵn sàng giải đáp mọi thắc mắc – không mất
              phí tư vấn, không ràng buộc.
            </p>
          </div>
          <Link
            to="/lien-he"
            className="btn-primary shrink-0 whitespace-nowrap"
          >
            <Phone size={14} />
            LIÊN HỆ NGAY
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ── Process ───────────────────────────────────────────────────────────────────
function Process() {
  return (
    <section className="section-padding" style={{ background: "#101010" }}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <SectionTitle
            label="Quy Trình"
            title="Từ Nhu Cầu Đến"
            titleAccent="Bàn Giao"
            center
          />
        </motion.div>

        <div className="relative grid md:grid-cols-4 gap-8">
          <div
            className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
            style={{ background: "#2A2A2A", zIndex: 0 }}
          />

          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="relative mb-5">
                <div
                  className="w-20 h-20 flex items-center justify-center font-display font-black text-2xl"
                  style={{ border: "2px solid #2A2A2A", background: "#1C1C1C" }}
                >
                  <span style={{ color: "#D71920" }}>{step.num}</span>
                </div>
                <div
                  className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center font-display font-black text-[9px]"
                  style={{ background: "#D71920", color: "#fff" }}
                >
                  {Number(step.num)}
                </div>
              </div>
              <h3 className="font-display font-bold text-white text-base mb-2 leading-snug">
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#A3A3A3" }}
              >
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Map ───────────────────────────────────────────────────────────────────────
function LocationMap() {
  return (
    <section className="section-padding" style={{ background: "#1C1C1C" }}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden aspect-video"
            style={{ border: "1px solid #2A2A2A" }}
          >
            <iframe
              src={CONTACT_INFO.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Bản đồ SaiGon AutoArt"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <SectionTitle
              label="Vị Trí"
              title="Địa Chỉ Của"
              titleAccent=" Chúng Tôi"
              className="mb-8"
            />

            <ul className="space-y-5 mb-8">
              {[
                {
                  icon: MapPin,
                  label: "Địa Chỉ",
                  value: CONTACT_INFO.address,
                  sub: CONTACT_INFO.city,
                },
                {
                  icon: Phone,
                  label: "Hotline",
                  value: CONTACT_INFO.hotline,
                  sub: "Gọi hoặc nhắn Zalo",
                },
                {
                  icon: Clock,
                  label: "Giờ Mở Cửa",
                  value: CONTACT_INFO.hours,
                  sub: CONTACT_INFO.hoursNote,
                },
              ].map(({ icon: Icon, label, value, sub }) => (
                <li key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 shrink-0 flex items-center justify-center"
                    style={{
                      background: "rgba(215,25,32,0.1)",
                      border: "1px solid rgba(215,25,32,0.2)",
                    }}
                  >
                    <Icon size={18} style={{ color: "#D71920" }} />
                  </div>
                  <div>
                    <p
                      className="font-display text-xs font-semibold tracking-[0.18em] uppercase mb-1"
                      style={{ color: "#A3A3A3" }}
                    >
                      {label}
                    </p>
                    <p className="text-white">{value}</p>
                    <p className="text-sm" style={{ color: "#A3A3A3" }}>
                      {sub}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={CONTACT_INFO.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex"
            >
              <ExternalLink size={15} />
              CHỈ ĐƯỜNG
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <SeoHead {...SEO_CONFIG.home} />
      <Hero />
      <About />
      <WhyUs />
      <Process />
      <LocationMap />
    </>
  );
}
