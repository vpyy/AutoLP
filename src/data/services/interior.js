/**
 * Dữ liệu cho Tab 5 – Nội thất (id: noi-that)
 */
import bannerImg from '../../assets/images/demo/noi-that/banner.jpg'
import imgDoiMau from '../../assets/images/demo/noi-that/doi-mau-noi-that.jpg'
import imgSanLimousine from '../../assets/images/demo/noi-that/san-limousine.jpg'
import imgBocDa from '../../assets/images/demo/noi-that/boc-da.jpg'
import imgTranDen from '../../assets/images/demo/noi-that/tran-den-noi-that.jpg'
// Cách âm
import imgCachAmSan from '../../assets/images/demo/cach-am/san.jpg'
import imgCachAmCua from '../../assets/images/demo/cach-am/cua.jpg'
import imgCachAmTran from '../../assets/images/demo/cach-am/tran.jpg'
import imgCachAmCapo from '../../assets/images/demo/cach-am/capo.jpg'
import imgCachAmHocBanh from '../../assets/images/demo/cach-am/hoc-banh.jpg'
import imgCachAmCop from '../../assets/images/demo/cach-am/cop.jpg'

export const INTERIOR_BANNER = {
  image: bannerImg,
  imageAlt: 'Nội thất ô tô cao cấp – ảnh minh họa',
}

export const INTERIOR_CATEGORIES = [
  {
    id: 'doi-mau-noi-that',
    name: 'Đổi màu nội thất',
    description: 'Taplo, cửa, vô lăng, cột',
    image: imgDoiMau,
    imageAlt: 'Đổi màu nội thất bọc da decal taplo cánh cửa vô lăng – ảnh minh họa',
  },
  {
    id: 'san-limousine',
    name: 'Sàn Limousine',
    description: 'Sàn gỗ/ván theo dòng xe',
    image: imgSanLimousine,
    imageAlt: 'Sàn Limousine gỗ ván lắp đặt ô tô – ảnh minh họa',
  },
  {
    id: 'boc-da',
    name: 'Bọc da',
    description: 'Da Nappa, PU, Alcantara',
    image: imgBocDa,
    imageAlt: 'Bọc ghế da Nappa Alcantara ô tô cao cấp – ảnh minh họa',
  },
  {
    id: 'tran-den',
    name: 'Trần & đèn nội thất',
    description: 'Trần sao, đèn viền LED',
    image: imgTranDen,
    imageAlt: 'Trần sao đèn viền nội thất ô tô – ảnh minh họa',
  },
  // Cách âm
  {
    id: 'san-cach-am',
    name: 'Cách âm',
    description: 'Vị trí: sàn, cửa, trần, capo, hốc bánh, cốp',
    image: imgSanLimousine, // Dùng lại ảnh sàn
    imageAlt: 'Cách âm nội thất ô tô – ảnh minh họa',
  },
]

export const INTERIOR_TABLE_COLUMNS = [
  { key: 'category', label: 'Hạng mục' },
  { key: 'material', label: 'Vật liệu / Hãng' },
  { key: 'package', label: 'Gói' },
  { key: 'price', label: 'Giá' },
]

export const INTERIOR_TABLE_ROWS = [
  {
    group: 'doi-mau-noi-that',
    category: 'Đổi màu nội thất',
    material: 'Bọc da / ốp vân / decal nội thất',
    package: 'Theo vị trí: taplo, cửa, vô lăng – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'san-limousine',
    category: 'Sàn Limousine',
    material: 'Sàn gỗ / ván Limousine',
    package: 'Theo dòng xe – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'boc-da',
    category: 'Bọc da – 2 ghế trước',
    material: 'Da Nappa / Da công nghiệp',
    package: 'Bọc ghế trước',
    price: 'Liên hệ',
  },
  {
    group: 'boc-da',
    category: 'Bọc da – Full 5 chỗ',
    material: 'Da Nappa / Alcantara',
    package: 'Bọc toàn bộ ghế xe 5 chỗ',
    price: 'Liên hệ',
  },
  {
    group: 'boc-da',
    category: 'Bọc da – Full 7 chỗ',
    material: 'Da Nappa / Da công nghiệp',
    package: 'Bọc toàn bộ ghế xe 7 chỗ',
    price: 'Liên hệ',
  },
  {
    group: 'tran-den',
    category: 'Trần & đèn nội thất',
    material: 'Trần sao / đèn viền LED',
    package: 'Theo dòng xe – cần cập nhật',
    price: 'Liên hệ',
  },
  // Cách âm
  {
    group: 'san-cach-am',
    category: 'Cách âm 4 cánh cửa',
    material: 'Vật liệu bitumen (Noico/STP)',
    package: 'Bộ 4 cánh cửa',
    price: 'Liên hệ',
  },
  {
    group: 'san-cach-am',
    category: 'Cách âm sàn xe',
    material: 'Vật liệu bitumen cao cấp',
    package: 'Sàn toàn bộ',
    price: 'Liên hệ',
  },
  {
    group: 'san-cach-am',
    category: 'Cách âm Full xe',
    material: 'Vật liệu bitumen (Noico/Dynamat/STP)',
    package: 'Cửa + Sàn + Trần – cần cập nhật',
    price: 'Liên hệ',
  },
]

export const SOUNDDEADENING_CATEGORIES = [
  {
    id: 'san-cach-am',
    name: 'Sàn xe',
    description: 'Vị trí dán chủ lực',
    image: imgCachAmSan,
    imageAlt: 'Cách âm sàn xe ô tô – ảnh minh họa',
  },
  {
    id: 'cua-cach-am',
    name: 'Cánh cửa',
    description: 'Cửa trước và cửa sau',
    image: imgCachAmCua,
    imageAlt: 'Cách âm cánh cửa ô tô – ảnh minh họa',
  },
  {
    id: 'tran-cach-am',
    name: 'Trần xe',
    description: 'Giảm nhiệt & tiếng gió',
    image: imgCachAmTran,
    imageAlt: 'Cách âm trần xe ô tô – ảnh minh họa',
  },
  {
    id: 'capo-cach-am',
    name: 'Capo / Vách động cơ',
    description: 'Giảm tiếng ồn động cơ',
    image: imgCachAmCapo,
    imageAlt: 'Cách âm capo vách động cơ ô tô – ảnh minh họa',
  },
  {
    id: 'hoc-banh-cach-am',
    name: 'Hốc bánh',
    description: 'Giảm tiếng đá bắn',
    image: imgCachAmHocBanh,
    imageAlt: 'Cách âm hốc bánh ô tô – ảnh minh họa',
  },
  {
    id: 'cop-cach-am',
    name: 'Cốp xe',
    description: 'Giảm tiếng rung cốp',
    image: imgCachAmCop,
    imageAlt: 'Cách âm cốp xe ô tô – ảnh minh họa',
  },
]

export const SOUNDDEADENING_TABLE_COLUMNS = [
  { key: 'location', label: 'Vị trí' },
  { key: 'material', label: 'Chất liệu' },
  { key: 'package', label: 'Gói' },
  { key: 'price', label: 'Giá' },
]

export const SOUNDDEADENING_TABLE_ROWS = [
  {
    group: 'san-cach-am',
    location: 'Cách âm sàn xe',
    material: 'Bitumen Noico 2mm / STP',
    package: 'Sàn toàn bộ xe',
    price: 'Liên hệ',
  },
  {
    group: 'san-cach-am',
    location: 'Cách âm sàn – Gói cơ bản',
    material: 'Bitumen tiêu chuẩn',
    package: 'Các vị trí chủ lực',
    price: 'Liên hệ',
  },
  {
    group: 'cua-cach-am',
    location: 'Cách âm cánh cửa (4 cửa)',
    material: 'Bitumen Noico / Dynamat',
    package: 'Bộ 4 cánh cửa',
    price: 'Liên hệ',
  },
  {
    group: 'tran-cach-am',
    location: 'Cách âm trần xe',
    material: 'Vật liệu bitumen + foam',
    package: 'Trần toàn bộ',
    price: 'Liên hệ',
  },
  {
    group: 'capo-cach-am',
    location: 'Cách âm capo',
    material: 'Bitumen Noico 2mm',
    package: 'Capo & vách động cơ',
    price: 'Liên hệ',
  },
  {
    group: 'hoc-banh-cach-am',
    location: 'Cách âm hốc bánh',
    material: 'Bitumen + foam chống nước',
    package: 'Bộ 4 bánh',
    price: 'Liên hệ',
  },
  {
    group: 'cop-cach-am',
    location: 'Cách âm cốp xe',
    material: 'Bitumen Noico',
    package: 'Cốp toàn bộ',
    price: 'Liên hệ',
  },
]
