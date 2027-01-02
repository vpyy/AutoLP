/**
 * Dữ liệu cho Tab Detailing (id: cach-am, label: Detailing)
 * Thay ảnh thật: thay đường dẫn import tương ứng bên dưới.
 * Khi chưa có đơn giá, trường price để 'Liên hệ' (hoặc bỏ trống để tự động hiển thị Liên hệ).
 */
import { FOLDER_IMAGES } from './galleryImages'

const DETAILING_IMAGES = FOLDER_IMAGES.detailing

export const CARE_BANNER = {
  image: DETAILING_IMAGES['detailing-6'],
  imageAlt: 'Dịch vụ Detailing chăm sóc xe toàn diện – SaiGon Auto Art',
}

/**
 * Gói Detailing chi tiết 8 bước – dùng chung cho phần hiển thị quy trình và Bảng 1.
 */
export const CARE_STEPS = [
  {
    id: 'noi-that-chi-tiet',
    step: 1,
    number: '01',
    title: 'Dọn nội thất chi tiết',
    description: 'Vệ sinh ghế, sàn, taplo, ron cửa; dưỡng và phục hồi da; khử mùi, khử khuẩn bằng máy ozone.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-7'],
    imageAlt: 'Dọn nội thất chi tiết – bước 1 gói Detailing',
  },
  {
    id: 've-sinh-khoang-may',
    step: 2,
    number: '02',
    title: 'Vệ sinh khoang máy',
    description: 'Làm sạch bụi bẩn, dầu mỡ và dưỡng các chi tiết trong khoang máy.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-4'],
    imageAlt: 'Vệ sinh khoang máy – bước 2 gói Detailing',
  },
  {
    id: 'tay-o-kinh',
    step: 3,
    number: '03',
    title: 'Tẩy ố kính',
    description: 'Loại bỏ vết ố nước, cặn khoáng, giúp kính trong và dễ quan sát.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-3'],
    imageAlt: 'Tẩy ố kính ô tô – bước 3 gói Detailing',
  },
  {
    id: 'tay-nhua-duong',
    step: 4,
    number: '04',
    title: 'Tẩy nhựa đường',
    description: 'Làm sạch nhựa đường bám trên thân và gầm xe.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-8'],
    imageAlt: 'Tẩy nhựa đường thân và gầm xe – bước 4 gói Detailing',
  },
  {
    id: 'danh-bong-hieu-chinh-son',
    step: 5,
    number: '05',
    title: 'Đánh bóng & hiệu chỉnh sơn',
    description: 'Xử lý xước xoáy, vết xước nhẹ, khôi phục độ bóng bề mặt sơn.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-6'],
    imageAlt: 'Đánh bóng hiệu chỉnh sơn – bước 5 gói Detailing',
  },
  {
    id: 've-sinh-dieu-hoa',
    step: 6,
    number: '06',
    title: 'Vệ sinh khoang điều hòa',
    description: 'Kiểm tra và vệ sinh bằng máy nội soi, giảm mùi hôi và bụi bẩn.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-5'],
    imageAlt: 'Vệ sinh khoang điều hòa bằng máy nội soi – bước 6 gói Detailing',
  },
  {
    id: 'rua-gam-chi-tiet',
    step: 7,
    number: '07',
    title: 'Rửa gầm chi tiết',
    description: 'Làm sạch gầm, hốc bánh, hệ thống treo.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-4'],
    imageAlt: 'Rửa gầm hốc bánh chi tiết – bước 7 gói Detailing',
  },
  {
    id: 'rua-xe-chi-tiet',
    step: 8,
    number: '08',
    title: 'Rửa xe chi tiết',
    description: 'Rửa nhiều công đoạn, làm sạch logo, khe kẽ, mâm và lốp.',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-1'],
    imageAlt: 'Rửa xe chi tiết nhiều công đoạn – bước 8 gói Detailing',
  },
]

/**
 * Dịch vụ Detailing làm riêng theo nhu cầu – xếp theo thứ tự ảnh đánh số 1–8.
 */
export const CARE_INDIVIDUAL_SERVICES = [
  {
    id: 'cham-soc-ngoai-that',
    category: 'Chăm sóc ngoại thất',
    detail: 'Tẩy nhiễm bề mặt, làm sạch mâm lốp, chrome và các khe kẽ',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-1'],
    imageAlt: 'Chăm sóc ngoại thất, làm sạch mâm lốp và khe kẽ',
  },
  {
    id: 'phuc-hoi-bao-ve-son',
    category: 'Phục hồi & bảo vệ sơn',
    detail: 'Đánh bóng, xử lý xước, phủ Ceramic hoặc Graphene, dưỡng nhựa ngoài',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-2'],
    imageAlt: 'Phục hồi và bảo vệ sơn bằng Ceramic hoặc Graphene',
  },
  {
    id: 'cham-soc-kinh-den',
    category: 'Chăm sóc kính & đèn',
    detail: 'Tẩy ố, đánh bóng, phủ chống bám nước kính; phục hồi đèn mờ, ố vàng',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-3'],
    imageAlt: 'Chăm sóc kính và phục hồi đèn pha ô tô',
  },
  {
    id: 'khoang-may-gam-xe',
    category: 'Khoang máy & gầm xe',
    detail: 'Vệ sinh khoang máy, gầm, phanh, hệ thống treo; phủ bảo vệ gầm',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-4'],
    imageAlt: 'Vệ sinh khoang máy, gầm xe và phủ bảo vệ gầm',
  },
  {
    id: 'he-thong-dieu-hoa',
    category: 'Hệ thống điều hòa',
    detail: 'Vệ sinh dàn lạnh, cửa gió, thay hoặc vệ sinh lọc gió cabin, khử mùi',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-5'],
    imageAlt: 'Vệ sinh hệ thống điều hòa và cửa gió điều hòa',
  },
  {
    id: 'danh-bong-hieu-chinh-sau',
    category: 'Đánh bóng & hiệu chỉnh sơn',
    detail: 'Loại bỏ xước xoáy, vết xước mịn, phục hồi độ bóng và màu sắc nguyên bản của sơn',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-6'],
    imageAlt: 'Đánh bóng và hiệu chỉnh bề mặt sơn chuyên sâu',
  },
  {
    id: 'cham-soc-phuc-hoi-noi-that',
    category: 'Chăm sóc & phục hồi nội thất',
    detail: 'Giặt ghế, trần, thảm; dưỡng và phục hồi da, nhựa; khử mùi, khử khuẩn',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-7'],
    imageAlt: 'Giặt ghế, dưỡng da và vệ sinh nội thất ô tô',
  },
  {
    id: 'tay-nhua-duong-bui-sat',
    category: 'Tẩy nhựa đường & bụi sắt',
    detail: 'Dung dịch chuyên dụng loại bỏ nhựa đường, bụi phanh và bụi sắt bám trên thân xe, vành mâm',
    price: 'Liên hệ',
    image: DETAILING_IMAGES['detailing-8'],
    imageAlt: 'Tẩy nhựa đường và bụi sắt trên thân xe',
  },
]

export const CARE_PACKAGE_PRICE_ITEM = 'Gói Detailing Chi Tiết 8 Bước'

/**
 * Bảng giá tham khảo gộp chung: 1 dòng gói 8 bước + các hạng mục làm riêng.
 */
export const CARE_PRICE_ROWS = [
  {
    item: CARE_PACKAGE_PRICE_ITEM,
    description: 'Thực hiện đầy đủ 8 bước trong quy trình chung Detailing',
    price: 'Liên hệ',
  },
  ...CARE_INDIVIDUAL_SERVICES.map((item) => ({
    item: item.category,
    description: item.detail,
    price: item.price || 'Liên hệ',
  })),
  {
    item: 'Thay nhớt Mobil Super Friction Fighter (3.5 lít)',
    description: 'Xe Honda City (3.5L) – 240.000 đ/lít',
    price: '840.000 đ/xe',
  },
  {
    item: 'Xịt chuột tấm chắn gầm máy',
    description: 'Hỗ trợ đi kèm',
    price: '0 đ',
  },
  {
    item: 'Rửa xe',
    description: 'Tặng kèm (0 đ) khi sử dụng gói dịch vụ lớn',
    price: '160.000 đ',
  },
]
