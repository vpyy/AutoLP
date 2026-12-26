/**
 * Dữ liệu cho Tab 7 – Phụ kiện & Thiết bị (id: man-hinh)
 */
import bannerImg from '../../assets/images/demo/man-hinh/banner.jpg'
import imgManHinh from '../../assets/images/demo/man-hinh/man-hinh.jpg'
import imgAndroidBox from '../../assets/images/demo/man-hinh/android-box.jpg'
import imgCameraHanhTrinh from '../../assets/images/showcase/cam-1.jpg'
import imgThamSan from '../../assets/images/demo/man-hinh/tham-san.jpg'
import imgCamBienApSuatLop from '../../assets/images/demo/man-hinh/cam-bien-ap-suat-lop.jpg'
import imgCamera360 from '../../assets/images/demo/man-hinh/camera-360.jpg'
import imgEpBienSo from '../../assets/images/demo/man-hinh/ep-bien-so.jpg'

export const ACCESSORIES_BANNER = {
  image: bannerImg,
  imageAlt: 'Phụ kiện thiết bị ô tô màn hình Android – ảnh minh họa',
}

export const ACCESSORIES_CATEGORIES = [
  {
    id: 'man-hinh',
    name: 'Màn hình',
    description: 'Android theo dòng xe',
    image: imgManHinh,
    imageAlt: 'Màn hình Android ô tô theo từng dòng xe – ảnh minh họa',
  },
  {
    id: 'android-box',
    name: 'Android Box',
    description: 'Vietmap, Carlinkit, Ottocast',
    image: imgAndroidBox,
    imageAlt: 'Android Box CarPlay ô tô – ảnh minh họa',
  },
  {
    id: 'camera-hanh-trinh',
    name: 'Camera hành trình',
    description: 'Vietmap, 70mai, TS2K',
    image: imgCameraHanhTrinh,
    imageAlt: 'Camera hành trình ô tô – ảnh minh họa',
  },
  {
    id: 'tham-san',
    name: 'Thảm sàn',
    description: 'Loại 5D/6D, TPE, cao su',
    image: imgThamSan,
    imageAlt: 'Thảm sàn 5D 6D da cao su ô tô – ảnh minh họa',
  },
  {
    id: 'cam-bien-ap-suat-lop',
    name: 'Cảm biến áp suất lốp',
    description: 'TPMS – Steelmate',
    image: imgCamBienApSuatLop,
    imageAlt: 'Cảm biến áp suất lốp TPMS ô tô – ảnh minh họa',
  },
  {
    id: 'camera-360',
    name: 'Camera 360',
    description: 'Elliview, Zestech',
    image: imgCamera360,
    imageAlt: 'Camera 360 ô tô – ảnh minh họa',
  },
  {
    id: 'ep-bien-so',
    name: 'Ép biển số cao cấp',
    description: 'Inox, chống nước',
    image: imgEpBienSo,
    imageAlt: 'Ép biển số cao cấp ô tô – ảnh minh họa',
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
]
