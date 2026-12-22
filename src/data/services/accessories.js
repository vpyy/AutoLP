/**
 * Dữ liệu cho Tab 7 – Màn hình & Phụ kiện thiết bị (id: man-hinh)
 */
import bannerImg from '../../assets/images/demo/man-hinh/banner.jpg'
import imgManHinh from '../../assets/images/demo/man-hinh/man-hinh.jpg'
import imgAndroidBox from '../../assets/images/demo/man-hinh/android-box.jpg'
import imgThamSan from '../../assets/images/demo/man-hinh/tham-san.jpg'
import imgCamBienApSuatLop from '../../assets/images/demo/man-hinh/cam-bien-ap-suat-lop.jpg'
import imgAmThanhPhu from '../../assets/images/demo/man-hinh/am-thanh-phu.jpg'
import imgCamera360 from '../../assets/images/demo/man-hinh/camera-360.jpg'
import imgEpBienSo from '../../assets/images/demo/man-hinh/ep-bien-so.jpg'
import imgDoDen from '../../assets/images/demo/man-hinh/do-den.jpg'

export const ACCESSORIES_BANNER = {
  image: bannerImg,
  imageAlt: 'Phụ kiện thiết bị ô tô màn hình Android – ảnh minh họa',
}

export const ACCESSORIES_CATEGORIES = [
  {
    id: 'do-den',
    name: 'Độ đèn',
    description: 'LED, Bi-LED (xem chi tiết tab Ngoại thất)',
    image: imgDoDen,
    imageAlt: 'Độ đèn LED Bi-LED ô tô – ảnh minh họa',
    linkTab: 'ngoai-that',
  },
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
    description: 'Carlinkit, Ottocast',
    image: imgAndroidBox,
    imageAlt: 'Android Box CarPlay ô tô – ảnh minh họa',
  },
  {
    id: 'tham-san',
    name: 'Thảm sàn',
    description: 'Loại 5D/6D, da, cao su',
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
    id: 'am-thanh-phu',
    name: 'Nâng cấp âm thanh',
    description: 'Loa, sub (xem chi tiết tab Âm thanh)',
    image: imgAmThanhPhu,
    imageAlt: 'Nâng cấp âm thanh ô tô – ảnh minh họa',
    linkTab: 'am-thanh',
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
    description: '[Chất liệu/kiểu – cần cập nhật]',
    image: imgEpBienSo,
    imageAlt: 'Ép biển số cao cấp ô tô – ảnh minh họa',
  },
]

export const ACCESSORIES_TABLE_COLUMNS = [
  { key: 'category', label: 'Hạng mục' },
  { key: 'brand', label: 'Hãng / Loại' },
  { key: 'package', label: 'Gói / Ghi chú' },
  { key: 'price', label: 'Giá' },
]

export const ACCESSORIES_TABLE_ROWS = [
  {
    group: 'man-hinh',
    category: 'Màn hình Android',
    brand: 'Zestech, Kovar, Elliview',
    package: 'Màn hình + công lắp – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'android-box',
    category: 'Android Box',
    brand: 'Carlinkit, Ottocast',
    package: 'Thiết bị + lắp đặt',
    price: 'Liên hệ',
  },
  {
    group: 'tham-san',
    category: 'Thảm sàn',
    brand: 'Loại 5D / 6D / Da / Cao su',
    package: 'Bộ đầy đủ theo dòng xe',
    price: 'Liên hệ',
  },
  {
    group: 'cam-bien-ap-suat-lop',
    category: 'Cảm biến áp suất lốp',
    brand: 'Steelmate',
    package: 'Bộ 4 cảm biến + lắp đặt',
    price: 'Liên hệ',
  },
  {
    group: 'camera-360',
    category: 'Camera 360',
    brand: 'Elliview, Zestech',
    package: 'Camera 360 + lắp đặt',
    price: 'Liên hệ',
  },
  {
    group: 'ep-bien-so',
    category: 'Ép biển số cao cấp',
    brand: '[Cần cập nhật]',
    package: '[Chất liệu/kiểu – cần cập nhật]',
    price: 'Liên hệ',
  },
  {
    group: 'do-den',
    category: 'Độ đèn',
    brand: 'Xem tab Ngoại thất & Khung gầm',
    package: 'Chi tiết tại tab Ngoại thất',
    price: 'Liên hệ',
  },
  {
    group: 'am-thanh-phu',
    category: 'Nâng cấp âm thanh',
    brand: 'Xem tab Âm thanh ô tô',
    package: 'Chi tiết tại tab Âm thanh',
    price: 'Liên hệ',
  },
]
