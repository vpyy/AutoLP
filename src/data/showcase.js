// Ảnh thật showcase trang Home lấy từ các folder dịch vụ trong src/assets/images.
// `slug` là tab tương ứng trên trang Dịch vụ (/dich-vu/<slug>).
import home2Img from '../assets/images/demo/home/home2.jpg'
import { FOLDER_IMAGE_LISTS } from './services/galleryImages'

const files = (folder) => FOLDER_IMAGE_LISTS[folder] || []
const named = (folder, test) => files(folder).filter((item) => test(item.name))

const toItems = (list, cat, label, altText) =>
  list.map((item) => ({ src: item.src, cat, label, alt: altText }))

const ppfItems = toItems(files('ppf'), 'ppf', 'Dán PPF', 'Thi công dán PPF bảo vệ sơn xe – SaiGon Auto Art')
const tintItems = toItems(
  files('pcn'),
  'tint',
  'Phim Cách Nhiệt',
  'Thi công dán phim cách nhiệt ô tô – SaiGon Auto Art'
)
const wrapItems = toItems(
  files('wrap'),
  'wrap',
  'Wrap Đổi Màu',
  'Thi công wrap đổi màu xe ô tô – SaiGon Auto Art'
)

const speakerItems = toItems(
  named('audio', (name) => /^(loa[1-7]|loamoi[1-5])$/.test(name)),
  'spk',
  'Loa & Tweeter',
  'Loa và tweeter nâng cấp âm thanh ô tô – SaiGon Auto Art'
)
const subItems = toItems(
  named('audio', (name) => /^loasub[2-6]$/.test(name)),
  'sub',
  'Subwoofer',
  'Loa subwoofer lắp đặt ô tô – SaiGon Auto Art'
)
const audioSystemItems = [
  ...toItems(
    named('audio', (name) => name === 'loa8' || name.startsWith('loadsp')),
    'audio-sys',
    'Hệ Thống Âm Thanh',
    'Hệ thống loa và DSP nâng cấp ô tô – SaiGon Auto Art'
  ),
  ...toItems(
    named('audio', (name) => name === 'loa-amply1' || name.startsWith('web-')),
    'audio-sys',
    'Hệ Thống Âm Thanh',
    'Amply nâng cấp âm thanh ô tô – SaiGon Auto Art'
  ),
  {
    src: home2Img,
    cat: 'audio-sys',
    label: 'Hệ Thống Âm Thanh',
    alt: 'Hệ thống âm thanh Rainbow thực tế tại SaiGon Auto Art',
  },
]

const screenItems = toItems(
  named(
    'accessories',
    (name) =>
      (name.startsWith('pk-manhinh') && !name.includes('goidau')) ||
      name.startsWith('pk-androidbox')
  ),
  'scr',
  'Màn Hình Android',
  'Màn hình Android và Android Box ô tô – SaiGon Auto Art'
)
const headrestItems = toItems(
  named('accessories', (name) => name === 'pk-manhinhgoidau'),
  'hr',
  'Màn Hình Gối Đầu',
  'Màn hình gối đầu giải trí gắn sau tựa đầu ô tô – SaiGon Auto Art'
)
const cameraItems = toItems(
  named(
    'accessories',
    (name) => name.startsWith('pk-cameraht') || name.startsWith('pk-cam360')
  ),
  'cam',
  'Camera Hành Trình',
  'Camera hành trình và camera 360 ô tô – SaiGon Auto Art'
)
const lightItems = toItems(
  named('exterior', (name) => name.startsWith('ngth-den')),
  'led',
  'Đèn Chiếu Sáng',
  'Độ đèn LED chiếu sáng ô tô – SaiGon Auto Art'
)

export const SHOWCASE_SECTIONS = [
  {
    id: 'ppf-cach-nhiet-wrap',
    label: 'Bảo Vệ & Đổi Màu Ngoại Thất',
    title: 'PPF, Cách Nhiệt',
    titleAccent: '& Wrap Đổi Màu',
    description:
      'Bảo vệ lớp sơn zin, chống nóng nội thất hoặc làm mới diện mạo chiếc xe với decal và màng phim chính hãng.',
    defaultSlug: 'ppf',
    filters: [
      { id: 'all', label: 'Tất Cả', slug: 'ppf' },
      { id: 'ppf', label: 'Dán PPF', slug: 'ppf' },
      { id: 'tint', label: 'Phim Cách Nhiệt', slug: 'phim-cach-nhiet' },
      { id: 'wrap', label: 'Wrap Đổi Màu', slug: 'wrap' },
    ],
    items: [...ppfItems, ...tintItems, ...wrapItems],
  },
  {
    id: 'am-thanh-o-to',
    label: 'Âm Thanh Xe Hơi',
    title: 'Âm Thanh',
    titleAccent: 'Ô Tô',
    description:
      'Nâng cấp hệ thống loa, subwoofer và ampli giúp âm thanh trong xe trong trẻo, bass sâu và đầy đặn hơn.',
    defaultSlug: 'am-thanh',
    filters: [
      { id: 'all', label: 'Tất Cả', slug: 'am-thanh' },
      { id: 'spk', label: 'Loa & Tweeter', slug: 'am-thanh' },
      { id: 'sub', label: 'Subwoofer', slug: 'am-thanh' },
      { id: 'audio-sys', label: 'Hệ Thống Âm Thanh', slug: 'am-thanh' },
    ],
    items: [...speakerItems, ...subItems, ...audioSystemItems],
  },
  {
    id: 'phu-kien-o-to',
    label: 'Phụ Kiện & Thiết Bị',
    title: 'Phụ Kiện',
    titleAccent: 'Ô Tô',
    description:
      'Màn hình Android, màn hình gối đầu, camera hành trình và các thiết bị đèn chiếu sáng giúp việc lái xe tiện nghi và an toàn hơn.',
    defaultSlug: 'man-hinh',
    filters: [
      { id: 'all', label: 'Tất Cả', slug: 'man-hinh' },
      { id: 'scr', label: 'Màn Hình Android', slug: 'man-hinh' },
      { id: 'hr', label: 'Màn Hình Gối Đầu', slug: 'man-hinh' },
      { id: 'cam', label: 'Camera Hành Trình', slug: 'man-hinh' },
      { id: 'led', label: 'Đèn Chiếu Sáng', slug: 'ngoai-that' },
    ],
    items: [...screenItems, ...headrestItems, ...cameraItems, ...lightItems],
  },
]
