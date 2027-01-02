/**
 * Dữ liệu cho các tab Ngoại thất (id: ngoai-that) và Khung gầm (id: khung-gam)
 */
import { FOLDER_IMAGES } from './galleryImages'

const EXTERIOR_IMAGES = FOLDER_IMAGES.exterior
const CHASSIS_IMAGES = FOLDER_IMAGES.chassis

export const EXTERIOR_BANNER = {
  image: EXTERIOR_IMAGES['ngth-bodykit2'],
  imageAlt: 'Ngoại thất ô tô độ – SaiGon Auto Art',
}

export const CHASSIS_BANNER = {
  image: CHASSIS_IMAGES['kg-phuoc1'],
  imageAlt: 'Nâng cấp khung gầm ô tô – SaiGon Auto Art',
}

export const CHASSIS_CATEGORIES = [
  {
    id: 'thanh-giang',
    name: 'Thanh giằng',
    description: 'Giằng tháp phuộc trước/sau',
    image: CHASSIS_IMAGES['thanhgiang1'],
    imageAlt: 'Thanh giằng tháp phuộc độ xe – SaiGon Auto Art',
  },
  {
    id: 'phuoc-lo-xo',
    name: 'Phuộc / Lò xo',
    description: 'Coilover, phuộc nâng cấp',
    image: CHASSIS_IMAGES['phuoc1'],
    imageAlt: 'Phuộc lò xo coilover nâng cấp ô tô – SaiGon Auto Art',
  },
  {
    id: 'phanh',
    name: 'Phanh',
    description: 'Đĩa, heo, má phanh',
    image: CHASSIS_IMAGES['phanh3'],
    imageAlt: 'Hệ thống phanh độ ô tô cao cấp – SaiGon Auto Art',
  },
  {
    id: 'phu-gam',
    name: 'Phủ gầm',
    description: 'Phủ gầm cao su non & bảo vệ pô',
    image: CHASSIS_IMAGES['phugamoto'],
    imageAlt: 'Phủ gầm cao su non bảo vệ gầm xe ô tô – SaiGon Auto Art',
  },
  {
    id: 'hoa-nhua-long-ve',
    name: 'Hóa nhựa lồng vè',
    description: 'Gia cố lồng vè nguyên bản',
    image: CHASSIS_IMAGES['ngth-hoanhualongve1'],
    imageAlt: 'Hóa nhựa lồng vè ô tô – SaiGon Auto Art',
  },
]

export const EXTERIOR_CATEGORIES = [
  {
    id: 'body-kit',
    name: 'Body kit / Cản / Ốp',
    description: 'Cản trước/sau, ốp cạnh sườn',
    image: EXTERIOR_IMAGES['ngth-bodykit2'],
    imageAlt: 'Body kit cản trước sau ốp sườn xe ô tô – SaiGon Auto Art',
  },
  {
    id: 'mam-lop',
    name: 'Mâm & Lốp',
    description: 'Mâm đúc, lốp hiệu suất',
    image: EXTERIOR_IMAGES['ngth-mam2'],
    imageAlt: 'Mâm xe lốp xe độ xe ô tô cao cấp – SaiGon Auto Art',
  },
  {
    id: 'den-do',
    name: 'Đèn (độ đèn)',
    description: 'LED, Bi-LED, Angel eyes',
    image: EXTERIOR_IMAGES['ngth-den2'],
    imageAlt: 'Độ đèn LED Bi-LED ô tô – SaiGon Auto Art',
  },
  {
    id: 'ong-xa',
    name: 'Ống xả',
    description: 'Ống xả thể thao, 2/4 nòng',
    image: EXTERIOR_IMAGES['ngth-ongxa2'],
    imageAlt: 'Ống xả thể thao độ xe ô tô – SaiGon Auto Art',
  },
  {
    id: 'be-buoc-dien',
    name: 'Bệ bước điện',
    description: 'Bậc lên xuống tự động',
    image: EXTERIOR_IMAGES['ngth-bebuoc1'],
    imageAlt: 'Bệ bước điện tự động ô tô – SaiGon Auto Art',
  },
  {
    id: 'cua-hit',
    name: 'Cửa hít',
    description: 'Đóng cửa tự động',
    image: EXTERIOR_IMAGES['ngth-cuahit1'],
    imageAlt: 'Cửa hít tự động ô tô – SaiGon Auto Art',
  },
]

export const EXTERIOR_TABLE_COLUMNS = [
  { key: 'category', label: 'Hạng mục', width: '17%' },
  { key: 'product', label: 'Tên sản phẩm / dịch vụ', width: '31%' },
  { key: 'unit', label: 'ĐVT', width: '8%', align: 'center' },
  { key: 'price', label: 'Đơn giá tham khảo', width: '24%', align: 'right' },
  { key: 'note', label: 'Ghi chú', width: '20%' },
]

export const EXTERIOR_PRICE_NOTE =
  'Giá tham khảo theo dòng xe, mẫu mã và cấu hình; liên hệ để được báo giá chính xác.'

/** group: id category để lọc theo hạng mục phía trên */
export const EXTERIOR_TABLE_ROWS = [
  // Khung gầm – Thanh giằng
  {
    group: 'thanh-giang',
    category: 'Thanh giằng',
    product: 'Thanh giằng full xe',
    unit: 'Xe',
    price: '17.900.000 – 21.500.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'thanh-giang',
    category: 'Thanh giằng',
    product: 'Thanh giằng tháp phuộc trước',
    unit: 'Bộ',
    price: '2.500.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'thanh-giang',
    category: 'Thanh giằng',
    product: 'Thanh giằng / cân bằng sau',
    unit: 'Bộ',
    price: '3.500.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'thanh-giang',
    category: 'Thanh giằng',
    product: 'Thanh giảm chấn / MTA',
    unit: 'Bộ',
    price: '6.500.000 đ',
    note: 'Tùy dòng xe',
  },

  // Khung gầm – Phuộc / Lò xo
  {
    group: 'phuoc-lo-xo',
    category: 'Phuộc / Lò xo',
    product: 'Phuộc nâng cấp (bộ 4)',
    unit: 'Bộ',
    price: '12.000.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'phuoc-lo-xo',
    category: 'Phuộc / Lò xo',
    product: 'Phuộc TEIN',
    unit: 'Bộ',
    price: '32.000.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'phuoc-lo-xo',
    category: 'Phuộc / Lò xo',
    product: 'Lò xo hạ gầm',
    unit: 'Bộ',
    price: '4.000.000 đ',
    note: 'Tùy dòng xe',
  },

  // Khung gầm – Phanh
  {
    group: 'phanh',
    category: 'Phanh',
    product: 'Má phanh hiệu suất',
    unit: 'Bộ',
    price: '2.500.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'phanh',
    category: 'Phanh',
    product: 'Đĩa phanh khoan rãnh',
    unit: 'Cặp',
    price: 'Liên hệ',
    note: 'Tùy mẫu',
  },
  {
    group: 'phanh',
    category: 'Phanh',
    product: 'Phanh BREMBO (big brake kit)',
    unit: 'Bộ',
    price: '60.000.000 đ',
    note: 'Tùy mẫu',
  },

  // Khung gầm – Phủ gầm
  {
    group: 'phu-gam',
    category: 'Phủ gầm',
    product: 'Phủ gầm Mountain + pô',
    unit: '7C',
    price: '4.480.000 đ',
    note: 'Bao gồm phủ gầm và pô',
  },

  // Khung gầm – Hóa nhựa lồng vè
  {
    group: 'hoa-nhua-long-ve',
    category: 'Hóa nhựa lồng vè',
    product: 'Hóa nhựa lồng vè (1 cặp / 2 bánh)',
    unit: 'Cặp',
    price: '1.500.000 đ',
    note: 'Thường làm 2 bộ; có thể tặng kèm',
  },
  {
    group: 'hoa-nhua-long-ve',
    category: 'Hóa nhựa lồng vè',
    product: 'Hóa nhựa lồng vè 4 bánh',
    unit: 'Xe',
    price: '3.000.000 đ',
    note: '',
  },

  // Ngoại thất – Body kit / Cản / Ốp
  {
    group: 'body-kit',
    category: 'Body kit / Cản / Ốp',
    product: 'Body kit full (nhựa ABS)',
    unit: 'Bộ',
    price: '15.000.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'body-kit',
    category: 'Body kit / Cản / Ốp',
    product: 'Cản trước / sau thể thao',
    unit: 'Bộ',
    price: '5.000.000 đ',
    note: 'Tùy mẫu',
  },
  {
    group: 'body-kit',
    category: 'Body kit / Cản / Ốp',
    product: 'Ốp cạnh sườn',
    unit: 'Bộ',
    price: '3.000.000 đ',
    note: 'Tùy mẫu',
  },
  {
    group: 'body-kit',
    category: 'Body kit / Cản / Ốp',
    product: 'Cánh gió / spoiler',
    unit: 'Bộ',
    price: '2.500.000 đ',
    note: 'Tùy mẫu',
  },
  {
    group: 'body-kit',
    category: 'Body kit / Cản / Ốp',
    product: 'Bộ ốp bậc trong ngoài titan 8 miếng',
    unit: 'Bộ',
    price: '700.000 đ',
    note: 'Tùy dòng xe',
  },

  // Ngoại thất – Mâm & Lốp
  {
    group: 'mam-lop',
    category: 'Mâm & Lốp',
    product: 'Mâm forged 18–20 inch (bộ 4)',
    unit: 'Bộ',
    price: '40.000.000 đ',
    note: 'Tùy mẫu',
  },
  {
    group: 'mam-lop',
    category: 'Mâm & Lốp',
    product: 'Mâm đúc / flow form (bộ 4)',
    unit: 'Bộ',
    price: '15.000.000 đ',
    note: 'Tùy mẫu',
  },
  {
    group: 'mam-lop',
    category: 'Mâm & Lốp',
    product: 'Lốp hiệu suất',
    unit: 'Cái',
    price: '4.500.000 đ',
    note: 'Tùy size',
  },

  // Ngoại thất – Đèn (độ đèn)
  {
    group: 'den-do',
    category: 'Đèn (độ đèn)',
    product: 'Độ đèn Bi-LED (1 cặp)',
    unit: 'Bộ',
    price: '6.500.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'den-do',
    category: 'Đèn (độ đèn)',
    product: 'Lắp đèn trợ sáng Cyber',
    unit: 'Bộ',
    price: '4.000.000 đ',
    note: 'Tùy bản 1/2/3',
  },
  {
    group: 'den-do',
    category: 'Đèn (độ đèn)',
    product: 'Bóng LED Bulbtek',
    unit: 'Bộ',
    price: '2.000.000 đ',
    note: 'Tùy chân bóng',
  },
  {
    group: 'den-do',
    category: 'Đèn (độ đèn)',
    product: 'Đèn Angel Eyes / mí mắt',
    unit: 'Bộ',
    price: 'Liên hệ',
    note: 'Tùy mẫu',
  },

  // Ngoại thất – Ống xả
  {
    group: 'ong-xa',
    category: 'Ống xả',
    product: 'Pô on/off thể thao',
    unit: 'Bộ',
    price: '3.000.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'ong-xa',
    category: 'Ống xả',
    product: 'Ống xả catback / full system',
    unit: 'Bộ',
    price: '20.000.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'ong-xa',
    category: 'Ống xả',
    product: 'Đuôi xả thể thao 2/4 nòng',
    unit: 'Bộ',
    price: 'Liên hệ',
    note: 'Tùy mẫu',
  },

  // Ngoại thất – Bệ bước điện
  {
    group: 'be-buoc-dien',
    category: 'Bệ bước điện',
    product: 'Bệ bước điện',
    unit: 'Bộ',
    price: '17.000.000 đ',
    note: '',
  },

  // Ngoại thất – Cửa hít
  {
    group: 'cua-hit',
    category: 'Cửa hít',
    product: 'Cửa hít',
    unit: 'Bộ',
    price: '18.000.000 đ',
    note: '',
  },
]
