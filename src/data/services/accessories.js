/**
 * Dữ liệu cho Tab 7 – Phụ kiện & Thiết bị (id: man-hinh)
 */
import { FOLDER_IMAGES, pendingImage } from './galleryImages'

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
    id: 'man-hinh-goi-dau',
    name: 'Màn hình gối đầu',
    description: 'Màn hình giải trí gắn sau tựa đầu',
    image: ACCESSORIES_IMAGES['pk-manhinhgoidau'],
    imageAlt: 'Màn hình gối đầu ô tô – SaiGon AutoArt',
  },
  {
    id: 'android-box',
    name: 'Android Box',
    description: 'Kết nối Android/CarPlay không dây',
    image: ACCESSORIES_IMAGES['pk-androidbox1'],
    imageAlt: 'Android Box CarPlay ô tô – SaiGon AutoArt',
  },
  {
    id: 'camera-hanh-trinh',
    name: 'Camera hành trình',
    description: 'Ghi hình trước/sau, cảnh báo',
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
    description: 'Cảnh báo áp suất lốp',
    image: ACCESSORIES_IMAGES['pk-cambienapsuat'],
    imageAlt: 'Cảm biến áp suất lốp TPMS ô tô – SaiGon AutoArt',
  },
  {
    id: 'camera-360',
    name: 'Camera 360',
    description: 'Quan sát 360 độ khi đỗ xe',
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
  {
    id: 'kich-binh-bom-lop',
    name: 'Kích bình bơm lốp',
    description: 'Kích bình, bơm lốp, vá lốp đa năng',
    image: ACCESSORIES_IMAGES['kichbinhbomlop'],
    imageAlt: 'Kích bình bơm lốp đa năng VIETMAP – SaiGon AutoArt',
  },
  {
    id: 'ung-dung-giao-thong',
    name: 'Ứng dụng hỗ trợ giao thông',
    description: 'Dẫn đường & cảnh báo giao thông',
    image: ACCESSORIES_IMAGES['ungdunghotrogiaothong'],
    imageAlt: 'Ứng dụng hỗ trợ giao thông VIETMAP LIVE – SaiGon AutoArt',
  },
  {
    id: 'man-hinh-hud',
    name: 'Màn hình cảnh báo giao thông',
    description: 'Hiển thị tốc độ, biển báo trên kính lái',
    image: ACCESSORIES_IMAGES['manhinhthongbaogiaothong'],
    imageAlt: 'Màn hình cảnh báo giao thông HUD VIETMAP – SaiGon AutoArt',
  },
  {
    id: 'ghe-goi-dau',
    name: 'Ghế gối đầu',
    description: 'Gối tựa đầu, gối cổ theo xe',
    image: pendingImage('Chờ bổ sung ảnh\nghế gối đầu'),
    imageAlt: 'Ghế gối đầu ô tô – SaiGon AutoArt',
  },
  {
    id: 'ban-lam-viec',
    name: 'Bàn làm việc',
    description: 'Bàn gấp gắn sau ghế, có ngăn ly',
    image: ACCESSORIES_IMAGES['banlamviecoto'],
    imageAlt: 'Bàn làm việc gấp gắn sau ghế ô tô – SaiGon AutoArt',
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
    product: 'Android Box BS10 4x64GB',
    unit: 'Bộ',
    price: '6.990.000 đ',
    note: 'Tặng Vietmap Live 3 năm, SIM 1 tháng',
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

  // Màn hình gối đầu
  {
    group: 'man-hinh-goi-dau',
    category: 'Màn hình gối đầu',
    product: 'Màn hình gối đầu ô tô',
    unit: 'Bộ / Cặp',
    price: 'Liên hệ',
    note: 'Màn hình giải trí Android/cảm ứng gắn sau tựa đầu ghế trước; báo giá theo dòng xe',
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

  // Kích bình bơm lốp – VIETMAP
  {
    group: 'kich-binh-bom-lop',
    category: 'Kích bình bơm lốp',
    product: 'Kích bình bơm lốp VIETMAP DK-MF139 (8000mAh)',
    unit: 'Cái',
    price: '1.990.000 đ',
    note: '5 trong 1: kích bình, bơm lốp tự ngắt, vá lốp, đèn SOS, sạc dự phòng',
  },
  {
    group: 'kich-binh-bom-lop',
    category: 'Kích bình bơm lốp',
    product: 'Kích bình bơm lốp VIETMAP DK-MF139 (13000mAh)',
    unit: 'Cái',
    price: '2.590.000 đ',
    note: 'Bản pin dung lượng cao',
  },

  // Ứng dụng hỗ trợ giao thông – VIETMAP LIVE
  {
    group: 'ung-dung-giao-thong',
    category: 'Ứng dụng hỗ trợ giao thông',
    product: 'VIETMAP LIVE – bản quyền 1 năm',
    unit: 'Gói',
    price: '590.000 đ',
    note: 'Dẫn đường & cảnh báo giao thông trên điện thoại, màn hình xe',
  },

  // Màn hình cảnh báo giao thông – VIETMAP HUD
  {
    group: 'man-hinh-hud',
    category: 'Màn hình cảnh báo giao thông',
    product: 'VIETMAP HUD H50',
    unit: 'Cái',
    price: '3.290.000 đ',
    note: 'Hiển thị tốc độ, biển báo, chỉ dẫn; tặng VIETMAP LIVE 24 tháng',
  },
  {
    group: 'man-hinh-hud',
    category: 'Màn hình cảnh báo giao thông',
    product: 'VIETMAP HUD H50 + OBD II',
    unit: 'Bộ',
    price: '4.280.000 đ',
    note: 'Đọc thông số xe qua cổng OBD II',
  },
  {
    group: 'man-hinh-hud',
    category: 'Màn hình cảnh báo giao thông',
    product: 'VIETMAP HUD H50 EV',
    unit: 'Cái',
    price: '4.280.000 đ',
    note: 'Cho xe điện VinFast VF3, VF5, VF e34, Limo Green, MPV 7',
  },
  {
    group: 'man-hinh-hud',
    category: 'Màn hình cảnh báo giao thông',
    product: 'VIETMAP HUD H1X / H1N / H1AS / H2AS',
    unit: 'Cái',
    price: 'Liên hệ',
    note: 'Tùy dòng xe',
  },

  // Ghế gối đầu
  {
    group: 'ghe-goi-dau',
    category: 'Ghế gối đầu',
    product: 'Ghế gối đầu ô tô',
    unit: 'Cái',
    price: 'Liên hệ',
    note: 'Tùy mẫu, chất liệu',
  },

  // Bàn làm việc
  {
    group: 'ban-lam-viec',
    category: 'Bàn làm việc',
    product: 'Bàn làm việc gấp gắn sau ghế ô tô',
    unit: 'Bộ',
    price: 'Liên hệ',
    note: 'Có ngăn để ly; tùy dòng xe',
  },
]
