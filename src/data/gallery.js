/**
 * Gallery data.
 * category must match GALLERY_CATEGORIES id.
 * Ảnh local lấy từ src/assets/images để load nhanh và không phụ thuộc mạng ngoài.
 */
import { SHOWCASE_SECTIONS } from './showcase'

const showcaseItems = SHOWCASE_SECTIONS.flatMap((s) => s.items)

const demoFiles = import.meta.glob('../assets/images/demo/**/*.jpg', {
  eager: true,
  import: 'default',
})
const demo = (folder, name) => demoFiles[`../assets/images/demo/${folder}/${name}.jpg`]

export const GALLERY_CATEGORIES = [
  { id: 'all',              label: 'Tất Cả' },
  { id: 'phim-cach-nhiet', label: 'Phim Cách Nhiệt' },
  { id: 'ppf',             label: 'PPF' },
  { id: 'wrap',            label: 'Wrap' },
  { id: 'am-thanh',        label: 'Âm Thanh' },
  { id: 'noi-that',        label: 'Nội Thất' },
  { id: 'ngoai-that',      label: 'Ngoại Thất' },
  { id: 'cach-am',         label: 'Cách Âm' },
]

const unsplash = (id) => ({
  src: `https://images.unsplash.com/${id}?w=1200&q=80`,
  thumb: `https://images.unsplash.com/${id}?w=600&q=75`,
})

const localPair = (src) => ({ src, thumb: src })

const tintShowcase = showcaseItems.filter((i) => i.cat === 'tint')
const ppfShowcase = showcaseItems.filter((i) => i.cat === 'ppf')
const wrapShowcase = showcaseItems.filter((i) => i.cat === 'wrap')
const audioShowcase = showcaseItems.filter((i) => ['spk', 'sub', 'audio-sys'].includes(i.cat))
const screenShowcase = showcaseItems.filter((i) => i.cat === 'scr')
const ledShowcase = showcaseItems.filter((i) => i.cat === 'led')
const camShowcase = showcaseItems
  .filter((i) => i.cat === 'cam')
  .filter((_, idx) => [0, 2, 5, 7].includes(idx))

const RAW_GROUPS = [
  {
    category: 'phim-cach-nhiet',
    entries: [
      ...tintShowcase.map((i) => ({ ...localPair(i.src), alt: i.alt })),
      { ...unsplash('photo-1619405399517-d7fce0f13302'), alt: 'Phim cách nhiệt toàn xe – SaiGon AutoArt' },
      { ...unsplash('photo-1555215695-3004980ad54e'), alt: 'Phim cách nhiệt kính sườn xe sedan' },
      { ...unsplash('photo-1492144534655-ae79c964c9d7'), alt: 'Phim cách nhiệt giảm nhiệt kính chắn gió' },
      { ...unsplash('photo-1544636331-e26879cd4d9b'), alt: 'Phim cách nhiệt trên xe thể thao' },
      { ...unsplash('photo-1503376780353-7e6692767b70'), alt: 'Kính xe sau khi phủ phim cách nhiệt' },
      { ...unsplash('photo-1562911791-c7a97b729ec5'), alt: 'Phim cách nhiệt bảo vệ nội thất xe' },
    ],
  },
  {
    category: 'ppf',
    entries: [
      ...ppfShowcase.map((i) => ({ ...localPair(i.src), alt: i.alt })),
      { ...localPair(demo('cach-am', 'step-01-tiep-nhan')), alt: 'Kiểm tra bề mặt sơn trước khi dán PPF' },
      { ...localPair(demo('cach-am', 'step-03-tay-bui')), alt: 'Làm sạch sâu bụi sơn trước khi dán PPF' },
      { ...localPair(demo('cach-am', 'step-04-danh-bong')), alt: 'Đánh bóng bề mặt sơn chuẩn bị dán PPF' },
      { ...localPair(demo('cach-am', 'step-05-phu-bao-ve')), alt: 'Phủ lớp bảo vệ sau khi dán PPF' },
      { ...unsplash('photo-1614026480418-bd11fdb9fa06'), alt: 'Dán PPF bảo vệ sơn xe sang – SaiGon AutoArt' },
      { ...unsplash('photo-1562911791-c7a97b729ec5'), alt: 'Xe thể thao sau khi hoàn thiện PPF' },
      { ...unsplash('photo-1503376780353-7e6692767b70'), alt: 'Chi tiết xe được bảo vệ PPF' },
    ],
  },
  {
    category: 'wrap',
    entries: [
      ...wrapShowcase.map((i) => ({ ...localPair(i.src), alt: i.alt })),
      { ...unsplash('photo-1544636331-e26879cd4d9b'), alt: 'Wrap đổi màu xe thể thao – SaiGon AutoArt' },
      { ...unsplash('photo-1555215695-3004980ad54e'), alt: 'Wrap đổi màu ngoại thất cá tính' },
      { ...unsplash('photo-1562911791-c7a97b729ec5'), alt: 'Wrap màu thể thao cho xe coupe' },
      { ...unsplash('photo-1619405399517-d7fce0f13302'), alt: 'Wrap đổi màu bảo vệ lớp sơn gốc' },
      { ...unsplash('photo-1614026480418-bd11fdb9fa06'), alt: 'Wrap cao cấp hoàn thiện bề mặt bóng' },
    ],
  },
  {
    category: 'am-thanh',
    entries: [
      ...audioShowcase.map((i) => ({ ...localPair(i.src), alt: i.alt })),
      { ...localPair(demo('am-thanh', 'loa-canh-cua')), alt: 'Loa cánh cửa component lắp trên xe' },
      { ...localPair(demo('am-thanh', 'loa-tweeter')), alt: 'Loa tweeter lắp cột A taplo' },
      { ...localPair(demo('am-thanh', 'subwoofer')), alt: 'Subwoofer hộp lắp khoang cốp' },
      { ...localPair(demo('am-thanh', 'ampli')), alt: 'Ampli nâng cấp hệ thống âm thanh ô tô' },
      { ...localPair(demo('am-thanh', 'dsp')), alt: 'Bộ xử lý tín hiệu DSP cho hệ thống loa' },
      { ...localPair(demo('am-thanh', 'cach-am-hop-loa')), alt: 'Cách âm khoang lắp loa trọn gói' },
    ],
  },
  {
    category: 'noi-that',
    entries: [
      { ...localPair(demo('noi-that', 'boc-da')), alt: 'Bọc da nội thất cao cấp – SaiGon AutoArt' },
      { ...localPair(demo('noi-that', 'doi-mau-noi-that')), alt: 'Đổi màu nội thất taplo và cánh cửa' },
      { ...localPair(demo('noi-that', 'san-limousine')), alt: 'Sàn Limousine cao cấp cho nội thất xe' },
      { ...localPair(demo('noi-that', 'tran-den-noi-that')), alt: 'Trần nội thất và hệ thống đèn viền' },
      { ...localPair(demo('man-hinh', 'man-hinh')), alt: 'Màn hình Android nội thất ô tô' },
      { ...localPair(demo('man-hinh', 'android-box')), alt: 'Android Box tích hợp màn hình zin' },
      { ...localPair(demo('man-hinh', 'camera-360')), alt: 'Camera 360 hỗ trợ quan sát nội thất' },
      { ...localPair(demo('man-hinh', 'tham-san')), alt: 'Thảm sàn 5D 6D nội thất ô tô' },
      ...screenShowcase.map((i) => ({ ...localPair(i.src), alt: i.alt })),
      { ...unsplash('photo-1558618666-fcd25c85cd64'), alt: 'Bọc ghế da nội thất cao cấp' },
      { ...unsplash('photo-1503376780353-7e6692767b70'), alt: 'Nội thất xe sang trọng' },
    ],
  },
  {
    category: 'ngoai-that',
    entries: [
      { ...localPair(demo('ngoai-that', 'body-kit')), alt: 'Nâng cấp body kit ngoại thất – SaiGon AutoArt' },
      { ...localPair(demo('ngoai-that', 'mam-lop')), alt: 'Mâm đúc và lốp hiệu suất nâng cấp' },
      { ...localPair(demo('ngoai-that', 'den-do')), alt: 'Độ đèn LED chiếu sáng ngoại thất' },
      { ...localPair(demo('ngoai-that', 'ong-xa')), alt: 'Ống xả thể thao nâng cấp âm thanh xả' },
      { ...localPair(demo('ngoai-that', 'phanh')), alt: 'Hệ thống phanh độ ngoại thất' },
      { ...localPair(demo('ngoai-that', 'phuoc-lo-xo')), alt: 'Phuộc lò xo nâng cấp khung gầm' },
      { ...localPair(demo('ngoai-that', 'thanh-giang')), alt: 'Thanh giằng khung gầm thân xe' },
      ...ledShowcase.map((i) => ({ ...localPair(i.src), alt: i.alt })),
      ...camShowcase.map((i) => ({ ...localPair(i.src), alt: i.alt })),
      { ...localPair(demo('man-hinh', 'ep-bien-so')), alt: 'Ép biển số cao cấp ngoại thất xe' },
      { ...localPair(demo('man-hinh', 'cam-bien-ap-suat-lop')), alt: 'Cảm biến áp suất lốp TPMS' },
      { ...unsplash('photo-1619405399517-d7fce0f13302'), alt: 'BMW nâng cấp ngoại thất – SaiGon AutoArt' },
      { ...unsplash('photo-1555215695-3004980ad54e'), alt: 'Chi tiết ngoại thất xe cao cấp' },
      { ...unsplash('photo-1562911791-c7a97b729ec5'), alt: 'Xe thể thao góc rộng ngoại thất' },
      { ...unsplash('photo-1492144534655-ae79c964c9d7'), alt: 'Siêu xe nâng cấp ngoại thất' },
    ],
  },
  {
    category: 'cach-am',
    entries: [
      { ...localPair(demo('cach-am', 'san')), alt: 'Cách âm sàn xe giảm tiếng ồn' },
      { ...localPair(demo('cach-am', 'cua')), alt: 'Cách âm cánh cửa ô tô' },
      { ...localPair(demo('cach-am', 'tran')), alt: 'Cách âm trần xe giảm tiếng gió' },
      { ...localPair(demo('cach-am', 'capo')), alt: 'Cách âm capo giảm tiếng động cơ' },
      { ...localPair(demo('cach-am', 'hoc-banh')), alt: 'Cách âm hốc bánh giảm tiếng đá bắn' },
      { ...localPair(demo('cach-am', 'cop')), alt: 'Cách âm cốp xe chống rung' },
      { ...localPair(demo('am-thanh', 'cach-am-hop-loa')), alt: 'Cách âm khoang hộp loa chuyên sâu' },
      { ...localPair(demo('cach-am', 'step-01-tiep-nhan')), alt: 'Bước 1: Tiếp nhận và kiểm tra xe' },
      { ...localPair(demo('cach-am', 'step-02-rua-xe')), alt: 'Bước 2: Rửa xe làm sạch bề mặt' },
      { ...localPair(demo('cach-am', 'step-03-tay-bui')), alt: 'Bước 3: Tẩy bụi sắt và làm sạch sâu sơn' },
      { ...localPair(demo('cach-am', 'step-04-danh-bong')), alt: 'Bước 4: Đánh bóng xử lý xước nhẹ' },
      { ...localPair(demo('cach-am', 'step-05-phu-bao-ve')), alt: 'Bước 5: Phủ lớp bảo vệ bề mặt sơn' },
      { ...localPair(demo('cach-am', 'step-06-noi-that')), alt: 'Bước 6: Vệ sinh và chăm sóc nội thất' },
      { ...localPair(demo('cach-am', 'step-07-kinh-mam')), alt: 'Bước 7: Vệ sinh kính và mâm xe' },
      { ...localPair(demo('cach-am', 'step-08-ban-giao')), alt: 'Bước 8: Kiểm tra tổng thể và bàn giao xe' },
      { ...unsplash('photo-1520340356584-f9917d1eea6f'), alt: 'Chăm sóc và đánh bóng xe' },
      { ...unsplash('photo-1565689157206-0fddef7589a2'), alt: 'Polishing làm bóng sơn chuẩn bị cách âm' },
    ],
  },
]

// Chu kỳ W-N-T-W-N lấp khít 2 hàng x 4 cột mỗi vòng, không để lại ô trống giữa lưới
const SIZE_PATTERN = ['wide', 'normal', 'tall', 'wide', 'normal']

export const GALLERY_ITEMS = RAW_GROUPS.flatMap(({ category, entries }) =>
  entries.map((entry, idx) => ({
    id: `${category}-${idx + 1}`,
    src: entry.src,
    thumb: entry.thumb,
    alt: entry.alt,
    category,
    size: SIZE_PATTERN[idx % SIZE_PATTERN.length],
  }))
)
