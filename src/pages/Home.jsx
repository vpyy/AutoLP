import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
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
  Info,
} from "lucide-react";
import SeoHead from "../components/common/SeoHead";
import ResponsiveImage from "../components/common/ResponsiveImage";
import SectionTitle from "../components/common/SectionTitle";
import { CONTACT_INFO } from "../data/contact";
import { SHOWCASE_SECTIONS } from "../data/showcase";
import { SEO_CONFIG } from "../utils/seoConfig";
import sgaaLogo from "../data/sgaa_logo.png";
import mainhomeImg from "../assets/images/demo/home/mainhome.jpg";
import home1Img from "../assets/images/demo/home/home1.jpg";
import home2Img from "../assets/images/demo/home/home2.jpg";
import home3Img from "../assets/images/demo/home/home3.jpg";
import { FOLDER_IMAGES } from "../data/services/galleryImages";

const decalMainImg = FOLDER_IMAGES.wrap["ddm-vnill4"];
const decalWrapImg = FOLDER_IMAGES.audio["loa1"];
const decalRoofImg = FOLDER_IMAGES.ppf["ppf-vkool2"];

// ── Images ────────────────────────────────────────────────────────────────────
const ABOUT_MAIN = mainhomeImg;
const ABOUT_INSET = sgaaLogo;
const STRIP_IMGS = [
  {
    src: home1Img,
    alt: "Dán PPF bảo vệ sơn xe",
  },
  {
    src: home2Img,
    alt: "Nâng cấp nội thất da cao cấp",
  },
  {
    src: home3Img,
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

// ── Hero banner (3-card grid) ─────────────────────────────────────────────────
function HeroBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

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

  const sideCards = [
    {
      src: decalWrapImg,
      alt: "Âm Thanh Ô Tô",
      label: "Âm Thanh Ô Tô",
      to: "/dich-vu/am-thanh",
    },
    {
      src: decalRoofImg,
      alt: "PPF, Cách Nhiệt, Wrap Đổi Màu",
      label: "PPF, Cách Nhiệt, Wrap Đổi Màu",
      to: "/dich-vu",
    },
  ];

  return (
    <>
      <div className="pt-16 md:pt-20" style={{ background: "#FFFFFF" }} />
      <section
        ref={ref}
        className="py-4 md:py-8"
        style={{ background: "#FFFFFF" }}
      >
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-3 md:gap-4">
            <div className="relative overflow-hidden lg:col-span-2 min-h-[480px] md:min-h-[560px] flex items-center">
              <motion.div
                className="absolute inset-0"
                style={{ scale: imgScale }}
              >
                <ResponsiveImage
                  src={decalMainImg}
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  loading="eager"
                  alt="SaiGon Auto Art – nâng cấp xe chuyên nghiệp tại TP. Đà Nẵng"
                  className="w-full h-full object-cover object-center"
                  fetchpriority="high"
                  decoding="async"
                />
              </motion.div>

              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0.82), rgba(0,0,0,0.5), rgba(0,0,0,0.18))",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
                }}
              />

              <motion.div
                style={{ y }}
                className="relative z-10 w-full p-6 md:p-10 lg:p-12"
              >
                <motion.div
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  className="max-w-2xl"
                >
                  <motion.p
                    variants={line}
                    className="section-label mb-4 text-base md:text-lg tracking-[0.14em] md:tracking-[0.12em] xl:whitespace-nowrap"
                    style={{ color: "#F0C612" }}
                  >
                    Sài Gòn Auto Art - Âm Thanh Ô Tô - King Wrap Đà Nẵng
                  </motion.p>
                  <motion.h1
                    variants={line}
                    className="font-display font-black text-white leading-[0.95] mb-3"
                    style={{ fontSize: "clamp(1.85rem, 3.8vw, 3.75rem)" }}
                  >
                    SAIGON <span style={{ color: "#F0C612" }}>AUTO ART</span>
                  </motion.h1>
                  <motion.p
                    variants={line}
                    className="font-display font-semibold text-white/85 tracking-[0.22em] uppercase text-xs md:text-sm mb-5"
                  >
                    Nội /ngoại thất ô tô, độ loa, độ đèn, lên đồ chơi xe hơi chính
                    hãng.
                  </motion.p>
                  <motion.p
                    variants={line}
                    className="text-white/85 text-sm md:text-lg max-w-lg leading-relaxed mb-8"
                  >
                    Chuyên nâng cấp, bảo vệ và hoàn thiện trải nghiệm ô tô tại Đà
                    Nẵng. Từ phim cách nhiệt, PPF đến âm thanh và nội thất cao
                    cấp.
                  </motion.p>
                  <motion.div variants={line} className="flex flex-wrap gap-3 md:gap-4">
                    <Link to="/dich-vu" className="btn-primary">
                      KHÁM PHÁ DỊCH VỤ
                    </Link>
                    <Link to="/lien-he" className="btn-ghost-light">
                      LIÊN HỆ TƯ VẤN
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>

            <div className="grid grid-rows-2 gap-3 md:gap-4">
              {sideCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.35 + i * 0.13,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  className="relative"
                >
                  <Link
                    to={card.to}
                    className="group relative block w-full h-full overflow-hidden aspect-[16/9] lg:aspect-auto lg:min-h-[200px]"
                  >
                    <ResponsiveImage
                      src={card.src}
                      alt={card.alt}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 45%, transparent 70%)",
                      }}
                    />
                    <p className="absolute bottom-4 left-5 font-display font-bold text-white text-lg md:text-xl">
                      {card.label}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section className="pt-12 pb-20 md:pt-14 md:pb-28" style={{ background: "#FFFFFF" }}>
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
              <ResponsiveImage
                src={ABOUT_MAIN}
                alt="Không gian xưởng SaiGon Auto Art – chuyên nghiệp, sạch sẽ"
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
              style={{ border: "4px solid #FFFFFF" }}
            >
              <ResponsiveImage
                src={ABOUT_INSET}
                alt="Logo SaiGon Auto Art"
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
              title="SaiGon Auto Art –"
              titleAccent="Nơi Xe Trở Thành Tác Phẩm"
              className="mb-7"
            />

            <p className="leading-[1.85] mb-5 font-medium text-[#1A1A1A]">
  SaiGon Auto Art ra đời từ niềm đam mê thực sự với ô tô và khát vọng mang đến
  không gian dịch vụ nâng cấp xe chuyên nghiệp, minh bạch và đáng tin cậy tại
  TP.Đà Nẵng. Chúng tôi tin rằng mỗi chiếc xe đều xứng đáng được chăm sóc đúng
  cách – không phải theo kiểu làm cho xong, mà là làm để chủ xe thực sự hài
  lòng và yên tâm khi lăn bánh.
</p>

<p className="leading-[1.85] mb-5 font-medium text-[#1A1A1A]">
  Chúng tôi không chạy theo số lượng. Mỗi xe vào xưởng đều được kiểm tra kỹ, tư
  vấn thẳng thắn và thi công đúng những gì đã cam kết. Vật liệu luôn chính
  hãng, có chứng từ rõ ràng – không dùng hàng thay thế mà không thông báo,
  không phát sinh chi phí giữa chừng.
</p>

<p className="leading-[1.85] mb-10 font-medium text-[#1A1A1A]">
  Từ dán phim cách nhiệt, PPF bảo vệ sơn, wrap đổi màu đến nâng cấp âm thanh,
  nội thất và khung gầm – SaiGon Auto Art phục vụ mọi nhu cầu nâng cấp xe với
  cùng một tiêu chuẩn: tỉ mỉ, trung thực và bảo hành đầy đủ.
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
              style={{ border: "1px solid #E5E5E5" }}
            >
              <ResponsiveImage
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
// ── Services showcase (3 nhóm ảnh mẫu + tab lọc cơ bản) ─────────────────────────
function ShowcaseBlock({ section, index }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleItems =
    activeFilter === "all"
      ? section.filters
          .slice(1)
          .flatMap((f) => section.items.filter((i) => i.cat === f.id).slice(0, 4))
      : section.items.filter((i) => i.cat === activeFilter);

  const activeFilterObj = section.filters.find((f) => f.id === activeFilter);
  const targetSlug = activeFilterObj ? activeFilterObj.slug : section.defaultSlug;
  const serviceLink = `/dich-vu/${targetSlug}`;

  return (
    <div
      id={`showcase-${section.id}`}
      className={
        index > 0
          ? "pt-14 md:pt-20 mt-14 md:mt-20 border-t border-[#E5E5E5]"
          : ""
      }
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-7">
        <SectionTitle
          label={section.label}
          title={section.title}
          titleAccent={section.titleAccent}
          subtitle={section.description}
        />
        <Link to={serviceLink} className="btn-primary shrink-0 self-start lg:self-auto">
          XEM DỊCH VỤ CHI TIẾT
          <ArrowRight size={15} />
        </Link>
      </div>

      <div
        className="flex flex-wrap gap-2.5 mb-6"
        role="group"
        aria-label={`Lọc ảnh ${section.label}`}
      >
        {section.filters.map((f) => {
          const isActive = f.id === activeFilter;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              aria-pressed={isActive}
              className={`font-display font-semibold text-xs sm:text-sm tracking-wider uppercase px-4 sm:px-5 py-2.5 filter-btn ${
                isActive ? "filter-btn-active" : ""
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, i) => {
            const itemSlug =
              section.filters.find((f) => f.id === item.cat)?.slug ||
              section.defaultSlug;
            return (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
              >
                <Link
                  to={`/dich-vu/${itemSlug}`}
                  className="group relative block overflow-hidden aspect-[4/3]"
                  style={{ border: "1px solid #E5E5E5" }}
                >
                  <ResponsiveImage
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.12) 55%, transparent)",
                    }}
                  >
                    <span className="font-display font-semibold text-white text-xs sm:text-sm tracking-wide">
                      {item.label}
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-white/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1">
                      Xem chi tiết tại trang dịch vụ <ArrowRight size={11} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <div
        className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 text-sm text-[#595959]"
        style={{ background: "#F5F5F5" }}
      >
        <p className="flex items-start sm:items-center gap-2 leading-relaxed">
          <Info size={16} className="shrink-0 mt-0.5 sm:mt-0 text-[#D71920]" />
          <span>
            Để tham khảo đầy đủ các gói và chi tiết dịch vụ, vui lòng truy cập
            trang Dịch vụ.
          </span>
        </p>
        <Link
          to={serviceLink}
          className="inline-flex items-center gap-1.5 font-display font-semibold text-xs tracking-wider uppercase text-[#D71920] hover:text-[#b01018] shrink-0"
        >
          Đến trang Dịch vụ <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

function ServicesShowcase() {
  return (
    <section
      className="py-16 md:py-24"
      style={{ background: "#FFFFFF", borderTop: "1px solid #E5E5E5" }}
      aria-label="Giới thiệu các nhóm dịch vụ nổi bật"
    >
      <div className="container-custom">
        {SHOWCASE_SECTIONS.map((section, idx) => (
          <ShowcaseBlock key={section.id} section={section} index={idx} />
        ))}
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="section-padding" style={{ background: "#F5F5F5" }}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <SectionTitle
                label="Lý Do Chọn Chúng Tôi"
                title="Tại Sao Nên Chọn"
                titleAccent="SaiGon Auto Art?"
              />
            </motion.div>

            <ul className="space-y-3.5 md:space-y-4">
              {WHY_US.map((item, i) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="flex items-center gap-3 text-base md:text-lg text-[#1A1A1A]"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0"
                    style={{ color: "#D71920" }}
                  />
                  <span className="font-medium">{item.title}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-lg aspect-[4/3] shadow-lg"
            style={{ border: "1px solid #E5E5E5" }}
          >
            <ResponsiveImage
              src={home1Img}
              alt="Kỹ thuật viên SaiGon Auto Art đang thi công chăm sóc xe"
              loading="lazy"
              className="w-full h-full object-cover object-[center_32%]"
            />
          </motion.div>
        </div>

        {/* Bottom CTA strip */}
        
      </div>
    </section>
  );
}

// ── Process ───────────────────────────────────────────────────────────────────
function Process() {
  return (
    <section className="section-padding" style={{ background: "#FFFFFF" }}>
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
            style={{ background: "#E5E5E5", zIndex: 0 }}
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
                  style={{ border: "2px solid #E5E5E5", background: "#F5F5F5" }}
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
              <h3 className="font-display font-bold text-[#1A1A1A] text-base mb-2 leading-snug">
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#595959" }}
              >
                {step.desc}
              </p>
            </motion.div>


            
          ))}
          
          
        </div>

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
            <p className="font-display font-bold text-[#1A1A1A] text-xl md:text-2xl mb-1">
              Vẫn còn băn khoăn?
            </p>
            <p className="text-sm" style={{ color: "#595959" }}>
              Đội ngũ SaiGon Auto Art sẵn sàng giải đáp mọi thắc mắc – không mất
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

// ── Map ───────────────────────────────────────────────────────────────────────
function LocationMap() {
  return (
    <section className="section-padding" style={{ background: "#F5F5F5" }}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden aspect-video"
            style={{ border: "1px solid #E5E5E5" }}
          >
            <iframe
              src={CONTACT_INFO.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Bản đồ SaiGon Auto Art"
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
                      style={{ color: "#595959" }}
                    >
                      {label}
                    </p>
                    <p className="text-[#1A1A1A]">{value}</p>
                    <p className="text-sm" style={{ color: "#595959" }}>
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

// ── Keyword service links (SEO nội bộ) ───────────────────────────────────────
const KEYWORD_LINKS = [
  { label: "Dán PPF ô tô Đà Nẵng", to: "/dich-vu/ppf" },
  { label: "Dán phim cách nhiệt ô tô Đà Nẵng", to: "/dich-vu/phim-cach-nhiet" },
  { label: "Dán phim cách nhiệt VKool Đà Nẵng", to: "/dich-vu/phim-cach-nhiet/vkool" },
  { label: "Nâng cấp âm thanh ô tô Đà Nẵng", to: "/dich-vu/am-thanh" },
  { label: "Cách âm chống ồn ô tô Đà Nẵng", to: "/dich-vu/cach-am-chong-on" },
  { label: "Nội thất ô tô Đà Nẵng", to: "/dich-vu/noi-that" },
  { label: "Dán decal đổi màu ô tô Đà Nẵng", to: "/dich-vu/wrap" },
  { label: "Độ ngoại thất ô tô Đà Nẵng", to: "/dich-vu/ngoai-that" },
  { label: "Nâng cấp khung gầm ô tô Đà Nẵng", to: "/dich-vu/khung-gam" },
  { label: "Nâng cấp phụ kiện, màn hình ô tô Đà Nẵng", to: "/dich-vu/man-hinh" },
  { label: "Chăm sóc và detailing ô tô Đà Nẵng", to: "/dich-vu/cham-soc-detailing" },
];

function SeoKeywordSection() {
  return (
    <section
      className="section-padding"
      style={{ background: "#FFFFFF", borderTop: "1px solid #E5E5E5" }}
      aria-label="Dịch vụ nâng cấp ô tô và độ xe ô tô tại Đà Nẵng"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            label="Dịch Vụ Nổi Bật"
            title="Nâng Cấp Ô Tô Đà Nẵng &"
            titleAccent="Độ Xe Ô Tô Đà Nẵng"
          />
        </motion.div>
        <p className="mt-6 max-w-3xl leading-relaxed" style={{ color: "#4A4A4A" }}>
          SaiGon Auto Art là xưởng nâng cấp ô tô và độ xe ô tô tại Đà Nẵng:
          dán PPF, dán phim cách nhiệt VKool, dán decal đổi màu, nâng cấp
          âm thanh, cách âm chống ồn, nội thất, ngoại thất – khung gầm, phụ
          kiện và chăm sóc detailing. Chọn hạng mục bạn cần để xem bảng giá và
          hình ảnh thực tế.
        </p>
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {KEYWORD_LINKS.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                className="group flex items-center justify-between gap-3 px-4 py-3.5 transition-colors duration-200 hover:border-[#D71920]"
                style={{ border: "1px solid #E5E5E5", background: "#FFFFFF" }}
              >
                <span className="font-display font-semibold text-sm text-[#1A1A1A] group-hover:text-[#D71920] transition-colors duration-200">
                  {item.label}
                </span>
                <ArrowRight
                  size={15}
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ color: "#D71920" }}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <SeoHead {...SEO_CONFIG.home} />
      <HeroBanner />
      <About />
      <ServicesShowcase />
      <WhyUs />
      <Process />
      <SeoKeywordSection />
      <LocationMap />
    </>
  );
}
