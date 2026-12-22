/**
 * Dữ liệu cho Tab 6 – Ngoại thất & Khung gầm (id: ngoai-that)
 * Có 2 nhóm: KHUNG GẦM và NGOẠI THẤT
 */
import bannerImg from '../../assets/images/demo/ngoai-that/banner.jpg'
import imgThanhGiang from '../../assets/images/demo/ngoai-that/thanh-giang.jpg'
import imgPhuocLoXo from '../../assets/images/demo/ngoai-that/phuoc-lo-xo.jpg'
import imgPhanh from '../../assets/images/demo/ngoai-that/phanh.jpg'
import imgBodyKit from '../../assets/images/demo/ngoai-that/body-kit.jpg'
import imgMamLop from '../../assets/images/demo/ngoai-that/mam-lop.jpg'
import imgDenDo from '../../assets/images/demo/ngoai-that/den-do.jpg'
import imgOngXa from '../../assets/images/demo/ngoai-that/ong-xa.jpg'

export const EXTERIOR_BANNER = {
  image: bannerImg,
  imageAlt: 'Ngoại thất và khung gầm ô tô độ – ảnh minh họa',
}

export const CHASSIS_CATEGORIES = [
  {
    id: 'thanh-giang',
    name: 'Thanh giằng',
    description: 'Giằng tháp phuộc trước/sau',
    image: imgThanhGiang,
    imageAlt: 'Thanh giằng tháp phuộc độ xe – ảnh minh họa',
  },
  {
    id: 'phuoc-lo-xo',
    name: 'Phuộc / Lò xo',
    description: 'Coilover, phuộc nâng cấp',
    image: imgPhuocLoXo,
    imageAlt: 'Phuộc lò xo coilover nâng cấp ô tô – ảnh minh họa',
  },
  {
    id: 'phanh',
    name: 'Phanh',
    description: 'Đĩa, heo, má phanh',
    image: imgPhanh,
    imageAlt: 'Hệ thống phanh độ ô tô cao cấp – ảnh minh họa',
  },
]

export const EXTERIOR_CATEGORIES = [
  {
    id: 'body-kit',
    name: 'Body kit / Cản / Ốp',
    description: 'Cản trước/sau, ốp cạnh sườn',
    image: imgBodyKit,
    imageAlt: 'Body kit cản trước sau ốp sườn xe ô tô – ảnh minh họa',
  },
  {
    id: 'mam-lop',
    name: 'Mâm & Lốp',
    description: 'Mâm đúc, lốp hiệu suất',
    image: imgMamLop,
    imageAlt: 'Mâm xe lốp xe độ xe ô tô cao cấp – ảnh minh họa',
    featured: true,
  },
  {
    id: 'den-do',
    name: 'Đèn (độ đèn)',
    description: 'LED, Bi-LED, Angel eyes',
    image: imgDenDo,
    imageAlt: 'Độ đèn LED Bi-LED ô tô – ảnh minh họa',
    featured: true,
  },
  {
    id: 'ong-xa',
    name: 'Ống xả',
    description: 'Ống xả thể thao, 2/4 nòng',
    image: imgOngXa,
    imageAlt: 'Ống xả thể thao độ xe ô tô – ảnh minh họa',
  },
]

export const EXTERIOR_TABLE_COLUMNS = [
  { key: 'groupLabel', label: 'Nhóm' },
  { key: 'category', label: 'Hạng mục' },
  { key: 'brand', label: 'Hãng (mẫu)' },
  { key: 'price', label: 'Giá' },
]

/** group: id category để lọc; groupLabel hiển thị ra bảng */
export const EXTERIOR_TABLE_ROWS = [
  {
    group: 'thanh-giang',
    groupLabel: 'Khung gầm',
    category: 'Thanh giằng',
    brand: '[Hãng – cần cập nhật]',
    price: 'Liên hệ',
  },
  {
    group: 'phuoc-lo-xo',
    groupLabel: 'Khung gầm',
    category: 'Phuộc / Lò xo',
    brand: 'KW, Bilstein, Tein, Eibach, BC Racing',
    price: 'Liên hệ',
  },
  {
    group: 'phanh',
    groupLabel: 'Khung gầm',
    category: 'Phanh',
    brand: 'Brembo, AP Racing, Endless',
    price: 'Liên hệ',
  },
  {
    group: 'body-kit',
    groupLabel: 'Ngoại thất',
    category: 'Body kit / Cản / Ốp',
    brand: '[Hãng – cần cập nhật]',
    price: 'Liên hệ',
  },
  {
    group: 'mam-lop',
    groupLabel: 'Ngoại thất',
    category: 'Mâm & Lốp',
    brand: 'Mâm: BBS, OZ Racing, Vossen – Lốp: Michelin, Pirelli, Bridgestone',
    price: 'Liên hệ',
  },
  {
    group: 'den-do',
    groupLabel: 'Ngoại thất',
    category: 'Đèn (độ đèn)',
    brand: 'Bi-LED / LED – [Hãng – cần cập nhật]',
    price: 'Liên hệ',
  },
  {
    group: 'ong-xa',
    groupLabel: 'Ngoại thất',
    category: 'Ống xả',
    brand: 'Akrapovič, Borla, Remus, Milltek',
    price: 'Liên hệ',
  },
]
