/**
 * Gallery data.
 * category must match GALLERY_CATEGORIES id.
 * Ảnh local lấy từ src/assets/images theo folder dịch vụ, không phụ thuộc mạng ngoài.
 */
import { FOLDER_IMAGE_LISTS } from './services/galleryImages'

export const GALLERY_CATEGORIES = [
  { id: 'all',              label: 'Tất Cả' },
  { id: 'phim-cach-nhiet', label: 'Phim Cách Nhiệt' },
  { id: 'ppf',             label: 'PPF' },
  { id: 'wrap',            label: 'Wrap' },
  { id: 'am-thanh',        label: 'Âm Thanh' },
  { id: 'noi-that',        label: 'Nội Thất' },
  { id: 'ngoai-that',      label: 'Ngoại Thất' },
  { id: 'cach-am',         label: 'Cách Âm' },
  { id: 'detailing',       label: 'Detailing' },
]

const files = (folder) => FOLDER_IMAGE_LISTS[folder] || []
const named = (folder, test) => files(folder).filter((item) => test(item.name))

const toEntries = (list, altText) =>
  list.map((item) => ({ src: item.src, thumb: item.src, alt: altText }))

const RAW_GROUPS = [
  {
    category: 'phim-cach-nhiet',
    entries: toEntries(files('pcn'), 'Thi công phim cách nhiệt – SaiGon AutoArt'),
  },
  {
    category: 'ppf',
    entries: toEntries(files('ppf'), 'Thi công dán PPF bảo vệ sơn xe – SaiGon AutoArt'),
  },
  {
    category: 'wrap',
    entries: toEntries(files('wrap'), 'Thi công wrap đổi màu – SaiGon AutoArt'),
  },
  {
    category: 'am-thanh',
    entries: toEntries(files('audio'), 'Nâng cấp âm thanh ô tô – SaiGon AutoArt'),
  },
  {
    category: 'noi-that',
    entries: toEntries(
      named('interior', (name) => name.startsWith('nt-')),
      'Nội thất ô tô cao cấp – SaiGon AutoArt'
    ),
  },
  {
    category: 'ngoai-that',
    entries: toEntries(files('exterior'), 'Ngoại thất và khung gầm ô tô – SaiGon AutoArt'),
  },
  {
    category: 'cach-am',
    entries: toEntries(
      named('interior', (name) => name.startsWith('ca-')),
      'Cách âm ô tô – SaiGon AutoArt'
    ),
  },
  {
    category: 'detailing',
    entries: toEntries(files('detailing'), 'Detailing chăm sóc xe – SaiGon AutoArt'),
  },
]

// Chu kỳ W-N-T-W-N lấp khít 2 hàng x 4 cột mỗi vòng, không để lại ô trống giữa lưới
const SIZE_PATTERN = ['wide', 'normal', 'tall', 'wide', 'normal']

// Giữ đều các hạng mục, tổng 100 ảnh => thư viện vừa đúng 10 trang (10 ảnh/trang)
const CATEGORY_LIMITS = {
  'phim-cach-nhiet': 10,
  ppf: 11,
  wrap: 10,
  'am-thanh': 15,
  'noi-that': 14,
  'ngoai-that': 21,
  'cach-am': 12,
  detailing: 7,
}

export const GALLERY_ITEMS = RAW_GROUPS.flatMap(({ category, entries }) =>
  entries.slice(0, CATEGORY_LIMITS[category] ?? entries.length).map((entry, idx) => ({
    id: `${category}-${idx + 1}`,
    src: entry.src,
    thumb: entry.thumb,
    alt: entry.alt,
    category,
    size: SIZE_PATTERN[idx % SIZE_PATTERN.length],
  }))
)
