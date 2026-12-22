/**
 * Dữ liệu cho Tab 8 – Cách âm & Chăm sóc xe (id: cach-am)
 * Ghi chú: "Quy trình tham khảo – chủ dự án xác nhận"
 */
import bannerImg from '../../assets/images/demo/cach-am/banner.jpg'
// Ảnh 8 bước
import imgStep01 from '../../assets/images/demo/cach-am/step-01-tiep-nhan.jpg'
import imgStep02 from '../../assets/images/demo/cach-am/step-02-rua-xe.jpg'
import imgStep03 from '../../assets/images/demo/cach-am/step-03-tay-bui.jpg'
import imgStep04 from '../../assets/images/demo/cach-am/step-04-danh-bong.jpg'
import imgStep05 from '../../assets/images/demo/cach-am/step-05-phu-bao-ve.jpg'
import imgStep06 from '../../assets/images/demo/cach-am/step-06-noi-that.jpg'
import imgStep07 from '../../assets/images/demo/cach-am/step-07-kinh-mam.jpg'
import imgStep08 from '../../assets/images/demo/cach-am/step-08-ban-giao.jpg'
// Ảnh vị trí cách âm
import imgSan from '../../assets/images/demo/cach-am/san.jpg'
import imgCua from '../../assets/images/demo/cach-am/cua.jpg'
import imgTran from '../../assets/images/demo/cach-am/tran.jpg'
import imgCapo from '../../assets/images/demo/cach-am/capo.jpg'
import imgHocBanh from '../../assets/images/demo/cach-am/hoc-banh.jpg'
import imgCop from '../../assets/images/demo/cach-am/cop.jpg'

export const CARE_BANNER = {
  image: bannerImg,
  imageAlt: 'Chăm sóc và cách âm ô tô – ảnh minh họa',
}

/**
 * 8 bước quy trình chăm sóc xe.
 * Ghi chú: "Quy trình tham khảo – chủ dự án xác nhận"
 */
export const CARE_STEPS = [
  {
    id: 'step-01',
    number: '01',
    title: 'Tiếp nhận & kiểm tra xe',
    description: 'Tiếp nhận xe, ghi nhận tình trạng sơn, nội ngoại thất và xác nhận yêu cầu dịch vụ với khách hàng.',
    image: imgStep01,
    imageAlt: 'Tiếp nhận kiểm tra xe bước 1 – ảnh minh họa',
  },
  {
    id: 'step-02',
    number: '02',
    title: 'Rửa xe & làm sạch bề mặt',
    description: 'Rửa xe 2 bước (pre-wash + hand wash), làm sạch gầm xe và vành mâm trước khi xử lý sơn.',
    image: imgStep02,
    imageAlt: 'Rửa xe làm sạch bề mặt bước 2 – ảnh minh họa',
  },
  {
    id: 'step-03',
    number: '03',
    title: 'Tẩy bụi sắt, nhựa đường, làm sạch sâu sơn',
    description: 'Dùng iron remover, clay bar xử lý bụi sắt và nhựa đường bám vào sơn — bước quan trọng trước đánh bóng.',
    image: imgStep03,
    imageAlt: 'Tẩy bụi sắt nhựa đường clay bar bước 3 – ảnh minh họa',
  },
  {
    id: 'step-04',
    number: '04',
    title: 'Đánh bóng, xử lý xước nhẹ',
    description: 'Đánh bóng bằng máy dual action, loại trừ swirl mark và xước mịn — phục hồi độ bóng sơn gốc.',
    image: imgStep04,
    imageAlt: 'Đánh bóng xử lý xước sơn xe bước 4 – ảnh minh họa',
  },
  {
    id: 'step-05',
    number: '05',
    title: 'Phủ bảo vệ (Ceramic / Wax)',
    description: 'Phủ ceramic coating 9H hoặc wax cao cấp — bảo vệ sơn, chống bám bẩn, tạo hydrophobic effect.',
    image: imgStep05,
    imageAlt: 'Phủ ceramic coating wax bảo vệ sơn xe bước 5 – ảnh minh họa',
  },
  {
    id: 'step-06',
    number: '06',
    title: 'Vệ sinh khoang máy & nội thất',
    description: 'Vệ sinh khoang máy, hút bụi nội thất, làm sạch da ghế, nhựa và ốp cửa.',
    image: imgStep06,
    imageAlt: 'Vệ sinh khoang máy nội thất xe bước 6 – ảnh minh họa',
  },
  {
    id: 'step-07',
    number: '07',
    title: 'Chăm sóc kính, mâm, nhựa & cao su',
    description: 'Đánh bóng và xử lý kính, làm sạch mâm xe, dưỡng nhựa và cao su chống phai theo thời gian.',
    image: imgStep07,
    imageAlt: 'Chăm sóc kính mâm nhựa cao su xe bước 7 – ảnh minh họa',
  },
  {
    id: 'step-08',
    number: '08',
    title: 'Kiểm tra cuối & bàn giao',
    description: 'Kiểm tra toàn bộ kết quả dưới ánh sáng chuyên dụng, bàn giao xe và tư vấn chăm sóc tại nhà.',
    image: imgStep08,
    imageAlt: 'Kiểm tra cuối bàn giao xe bước 8 – ảnh minh họa',
  },
]

export const SOUNDDEADENING_CATEGORIES = []

export const CARE_TABLE_COLUMNS = [
  { key: 'category', label: 'Hạng mục' },
  { key: 'detail', label: 'Chi tiết' },
  { key: 'price', label: 'Giá' },
]

export const CARE_TABLE_ROWS = [
  // Gói Detailing
  {
    group: 'cham-soc',
    category: 'Gói Detailing Cơ bản',
    detail: 'Rửa xe 2 bước, hút bụi, vệ sinh nội thất – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'cham-soc',
    category: 'Gói Detailing Nâng cao',
    detail: 'Đánh bóng, tẩy bụi sắt, clay bar, wax bảo vệ – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'cham-soc',
    category: 'Gói Detailing Cao cấp',
    detail: 'Đầy đủ 8 bước + Ceramic Coating 9H bảo vệ sơn – cần cập nhật',
    price: 'Liên hệ',
  },
]
