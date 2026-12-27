/**
 * Dữ liệu cho Tab 7 – Phụ kiện & Thiết bị (id: man-hinh)
 */
import { FOLDER_IMAGES } from './galleryImages'

const ACCESSORIES_IMAGES = FOLDER_IMAGES.accessories

export const ACCESSORIES_BANNER = {
  image: ACCESSORIES_IMAGES['pk-manhinh3'],
  imageAlt: 'Phụ kiện thiết bị ô tô màn hình Android – SaiGon AutoArt',
}

export const ACCESSORIES_CATEGORIES = [
  {
    id: 'man-hinh',
    name: 'Màn hình',
    description: 'Android theo dòng xe',
    image: ACCESSORIES_IMAGES['pk-manhinh1'],
    imageAlt: 'Màn hình Android ô tô theo từng dòng xe – SaiGon AutoArt',
  },
  {
    id: 'android-box',
    name: 'Android Box',
    description: 'Vietmap, Carlinkit, Ottocast',
    image: ACCESSORIES_IMAGES['pk-androidbox1'],
    imageAlt: 'Android Box CarPlay ô tô – SaiGon AutoArt',
  },
  {
    id: 'camera-hanh-trinh',
    name: 'Camera hành trình',
    description: 'Vietmap, 70mai, TS2K',
    image: ACCESSORIES_IMAGES['pk-cameraht1'],
    imageAlt: 'Camera hành trình ô tô – SaiGon AutoArt',
  },
  {
    id: 'tham-san',
    name: 'Thảm sàn',
    description: 'Loại 5D/6D, TPE, cao su',
    image: ACCESSORIES_IMAGES['pk-thamsan1'],
    imageAlt: 'Thảm sàn 5D 6D da cao su ô tô – SaiGon AutoArt',
  },
  {
    id: 'cam-bien-ap-suat-lop',
    name: 'Cảm biến áp suất lốp',
    description: 'TPMS – Steelmate',
    image: ACCESSORIES_IMAGES['pk-cambienapsuat'],
    imageAlt: 'Cảm biến áp suất lốp TPMS ô tô – SaiGon AutoArt',
  },
  {
    id: 'camera-360',
    name: 'Camera 360',
    description: 'Elliview, Zestech',
    image: ACCESSORIES_IMAGES['pk-cam360'],
    imageAlt: 'Camera 360 ô tô – SaiGon AutoArt',
  },
  {
    id: 'ep-bien-so',
    name: 'Ép biển số cao cấp',
    description: 'Inox, chống nước',
    image: ACCESSORIES_IMAGES['pk-bienso'],
    imageAlt: 'Ép biển số cao cấp ô tô – SaiGon AutoArt',
  },
  {
    id: 'gia-noc',
    name: 'Giá nóc',
    description: 'Thanh dọc, thanh ngang, thùng đồ',
    image: ACCESSORIES_IMAGES['pk-gianoc1'],
    imageAlt: 'Giá nóc ô tô – SaiGon AutoArt',
  },
  {
    id: 'tem-xe',
    name: 'Tem xe',
    description: 'Decal, tem trang trí theo yêu cầu',
    image: ACCESSORIES_IMAGES['pk-temxe1'],
    imageAlt: 'Tem xe ô tô – SaiGon AutoArt',
  },
]

export const ACCESSORIES_TABLE_COLUMNS = [
  { key: 'category', label: 'Hạng mục', width: '17%' },
  { key: 'product', label: 'Tên sản phẩm / dịch vụ', width: '31%' },
  { key: 'unit', label: 'ĐVT', width: '8%', align: 'center' },
  { key: 'price', label: 'Đơn giá tham khảo', width: '24%', align: 'right' },
  { key: 'note', label: 'Ghi chú', width: '20%' },
]

export const ACCESSORIES_PRICE_NOTE =
  'Giá tham khảo theo dòng xe, mẫu mã và cấu hình; liên hệ để được báo giá chính xác.'

/** group: id category để lọc theo hạng mục phía trên */
export const ACCESSORIES_TABLE_ROWS = [
  // Android Box
  {
    group: 'android-box',
    category: 'Android Box',
    product: 'Box Android Vietmap BS10 6x128GB',
    unit: 'Bộ',
    price: '8.390.000 đ',
    note: 'Có mã cao hơn',
  },
  {
    group: 'android-box',
    category: 'Android Box',
    product: 'Android Box BS10',
    unit: 'Bộ',
    price: '6.990.000 đ',
    note: 'Ảnh nguồn không ghi cấu hình',
  },

  // Camera hành trình
  {
    group: 'camera-hanh-trinh',
    category: 'Camera hành trình',
    product: 'Camera hành trình Vietmap trước sau S860',
    unit: 'Cái',
    price: '4.890.000 đ',
    note: '',
  },
  {
    group: 'camera-hanh-trinh',
    category: 'Camera hành trình',
    product: 'Camera hành trình TS2K Lite',
    unit: 'Bộ',
    price: '3.290.000 đ',
    note: '',
  },
  {
    group: 'camera-hanh-trinh',
    category: 'Camera hành trình',
    product: 'Camera hành trình 70mai M500 trước',
    unit: 'Cái',
    price: '2.600.000 đ',
    note: '',
  },

  // Màn hình Android
  {
    group: 'man-hinh',
    category: 'Màn hình',
    product: 'Màn hình Android Kovar T1',
    unit: 'Bộ',
    price: '5.500.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'man-hinh',
    category: 'Màn hình',
    product: 'Màn hình Android Zestech E360',
    unit: 'Bộ',
    price: '8.500.000 đ',
    note: 'Tùy dòng xe',
  },

  // Thảm sàn
  {
    group: 'tham-san',
    category: 'Thảm sàn',
    product: 'Thảm sàn da 5D / 6D',
    unit: 'Bộ',
    price: '2.500.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'tham-san',
    category: 'Thảm sàn',
    product: 'Thảm sàn TPE đúc khuôn',
    unit: 'Bộ',
    price: 'Liên hệ',
    note: 'Tùy dòng xe',
  },

  // Cảm biến áp suất lốp
  {
    group: 'cam-bien-ap-suat-lop',
    category: 'Cảm biến áp suất lốp',
    product: 'Cảm biến áp suất lốp Steelmate TP-S23 Pro (van trong)',
    unit: 'Bộ',
    price: '3.000.000 đ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'cam-bien-ap-suat-lop',
    category: 'Cảm biến áp suất lốp',
    product: 'Cảm biến áp suất lốp Steelmate van ngoài',
    unit: 'Bộ',
    price: '2.300.000 đ',
    note: 'Tùy dòng xe',
  },

  // Camera 360
  {
    group: 'camera-360',
    category: 'Camera 360',
    product: 'Camera 360 Elliview / Zestech',
    unit: 'Bộ',
    price: '15.000.000 đ',
    note: 'Tùy dòng xe',
  },

  // Ép biển số cao cấp
  {
    group: 'ep-bien-so',
    category: 'Ép biển số cao cấp',
    product: 'Ép biển số cao cấp (cặp 2 biển)',
    unit: 'Cặp',
    price: '800.000 đ',
    note: 'Tùy mẫu',
  },
  {
    group: 'ep-bien-so',
    category: 'Ép biển số cao cấp',
    product: 'Ép biển số tiêu chuẩn (cặp 2 biển)',
    unit: 'Cặp',
    price: '500.000 đ',
    note: 'Tùy mẫu',
  },

  // Giá nóc
  {
    group: 'gia-noc',
    category: 'Giá nóc',
    product: 'Giá nóc thanh dọc / thanh ngang theo dòng xe',
    unit: 'Bộ',
    price: 'Liên hệ',
    note: 'Tùy dòng xe',
  },
  {
    group: 'gia-noc',
    category: 'Giá nóc',
    product: 'Thùng đồ / hộp đựng đồ trên nóc xe',
    unit: 'Bộ',
    price: 'Liên hệ',
    note: 'Tùy mẫu, dung tích',
  },

  // Tem xe
  {
    group: 'tem-xe',
    category: 'Tem xe',
    product: 'Tem / decal trang trí theo yêu cầu',
    unit: 'Bộ',
    price: 'Liên hệ',
    note: 'Tùy mẫu, kích thước',
  },
]
