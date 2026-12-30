// Ảnh thật theo từng folder dịch vụ trong src/assets/images.
// - Tab 1–3: ảnh chia theo brand, ảnh chỉ có số (nếu có) là ảnh chung dự phòng.
// - Tab 4–7: tối đa 3 ảnh cho mỗi card hạng mục.
// - Tab 8: ảnh đánh số 1–8 dùng cho Các Hạng Mục Làm Riêng.
const imageFiles = import.meta.glob('../../assets/images/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const FOLDER_NAMES = {
  pcn: 'PCN',
  ppf: 'PPF',
  wrap: 'DecalDoiMau',
  audio: 'AmThanh',
  interior: 'Noithat-Cacham',
  exterior: 'Ngoaithat-Khunggam',
  accessories: 'Phukien-Thietbi',
  detailing: 'Detailing',
}

function filesByFolder(folder) {
  const prefix = `../../assets/images/${folder}/`
  return Object.entries(imageFiles)
    .filter(([path]) => path.startsWith(prefix))
    .map(([path, src]) => {
      const file = path.slice(prefix.length)
      return { file, name: file.replace(/\.[^.]+$/, ''), src }
    })
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
}

const FILE_SETS = Object.fromEntries(
  Object.entries(FOLDER_NAMES).map(([key, folder]) => [key, filesByFolder(folder)])
)

export const FOLDER_IMAGE_LISTS = FILE_SETS

export const FOLDER_IMAGES = Object.fromEntries(
  Object.entries(FILE_SETS).map(([key, list]) => [
    key,
    Object.fromEntries(list.map((item) => [item.name, item.src])),
  ])
)

const pic = (folderKey, ...names) =>
  names.map((name) => FOLDER_IMAGES[folderKey]?.[name]).filter(Boolean)

// Ảnh chờ bổ sung: SVG placeholder (data URI) thay cho ảnh thật khi chưa có ảnh.
const escapeXml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function pendingImage(label) {
  const lines = label.split('\n')
  const labelSvg = lines
    .map(
      (line, i) =>
        `<text x="200" y="${272 + i * 26}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="600" fill="#6B6B6B">${escapeXml(line)}</text>`
    )
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><rect width="400" height="400" fill="#EDEDED"/><rect x="14" y="14" width="372" height="372" fill="none" stroke="#C4C4C4" stroke-width="2" stroke-dasharray="10 8"/><g fill="none" stroke="#A6A6A6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="136" y="110" width="128" height="96" rx="8"/><circle cx="168" cy="140" r="10"/><path d="M148 194 l32 -30 22 20 16 -14 36 24"/></g><text x="200" y="242" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="800" letter-spacing="1.5" fill="#8A8A8A">CHỜ BỔ SUNG ẢNH</text>${labelSvg}</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// Tên file chỉ gồm chữ cái đầu dịch vụ (nếu có) + chữ số => ảnh chung.
const GENERAL_NAME = /^(?:[a-z]{2,}-)?\d+$/

const generalImages = (folderKey) =>
  FILE_SETS[folderKey].filter((item) => GENERAL_NAME.test(item.name)).map((item) => item.src)

function brandImages(folderKey, prefix, token) {
  const specific = FILE_SETS[folderKey]
    .filter(
      (item) =>
        item.name === `${prefix}-${token}` || item.name.startsWith(`${prefix}-${token}`)
    )
    .map((item) => item.src)

  if (specific.length) return specific

  const general = generalImages(folderKey)
  if (general.length) return general

  return FILE_SETS[folderKey].map((item) => item.src)
}

const TAB_BRAND_CONFIG = {
  'phim-cach-nhiet': {
    folderKey: 'pcn',
    prefix: 'pcn',
    brands: {
      vkool: 'vkool',
      '3m': '3m',
      protec: 'protec',
      'ntech-ceramax': 'ntech',
      rayno: 'rayno',
      global: 'global',
    },
  },
  ppf: {
    folderKey: 'ppf',
    prefix: 'ppf',
    brands: {
      'vkool-ppf': 'vkool',
      'protec-ppf': 'vinil',
      'teckwrap-ppf': 'techwrap',
      'gswf-ppf': 'gswf',
      'zappa-ppf': 'zappa',
    },
  },
  wrap: {
    folderKey: 'wrap',
    prefix: 'ddm',
    brands: {
      'vinyl-frog': 'vnill',
      'teckwrap-wrap': 'techwrap',
      'color-ppf': 'color',
    },
  },
}

export const TAB_BRAND_IMAGES = Object.fromEntries(
  Object.entries(TAB_BRAND_CONFIG).map(([tabId, config]) => [
    tabId,
    Object.fromEntries(
      Object.entries(config.brands).map(([brandId, token]) => [
        brandId,
        brandImages(config.folderKey, config.prefix, token),
      ])
    ),
  ])
)

const BRAND_TOKENS = [
  ['3m', '3M'],
  ['vkool', 'V-KOOL'],
  ['protec', 'Protec'],
  ['gswf', 'GSWF'],
  ['techwrap', 'TeckWrap'],
  ['vinil', 'Vinyl Frog'],
  ['vnill', 'Vinyl Frog'],
  ['color', 'Color PPF'],
  ['ntech', 'Ntech & CeraMax'],
  ['rayno', 'Rayno'],
  ['global', 'Global Window Film'],
  ['zappa', 'Zappa'],
]

const brandLabel = (name) => {
  const hit = BRAND_TOKENS.find(([token]) => name.includes(`-${token}`))
  return hit ? hit[1] : 'Thi Công'
}

// Tất cả ảnh trong folder dịch vụ, lặp lại vô hạn trên dải ảnh trước bảng giá.
export const SERVICE_TAB_GALLERY = {
  'phim-cach-nhiet': FILE_SETS.pcn.map((item) => {
    const brand = brandLabel(item.name)
    return {
      src: item.src,
      label: brand,
      alt: `Thi công phim cách nhiệt ${brand} – SaiGon AutoArt`,
    }
  }),
  ppf: FILE_SETS.ppf.map((item) => {
    const brand = brandLabel(item.name)
    return {
      src: item.src,
      label: brand,
      alt: `Thi công PPF ${brand} – SaiGon AutoArt`,
    }
  }),
  wrap: FILE_SETS.wrap.map((item) => {
    const brand = brandLabel(item.name)
    return {
      src: item.src,
      label: brand,
      alt: `Thi công wrap đổi màu ${brand} – SaiGon AutoArt`,
    }
  }),
}

// Tối đa 3 ảnh cho mỗi card hạng mục ở tab 4–7.
export const CATEGORY_CARD_IMAGES = {
  // Tab 4 – Âm thanh
  'loa-canh-cua': pic('audio', 'loamoi1', 'loamoi3', 'loamoi4'),
  'loa-tweeter': pic('audio', 'loamoi2', 'loamoi5', 'loa4'),
  subwoofer: pic('audio', 'loasub2', 'loasub3', 'loasub4'),
  ampli: pic('audio', 'loasub1', 'web-ampli-focal', 'web-ampli-audison'),
  dsp: pic('audio', 'loa8', 'loadsp1', 'loadsp2'),

  // Tab 5 – Nội thất
  'doi-mau-noi-that': pic(
    'interior',
    'nt-doimaunotthat1',
    'nt-doimaunotthat2',
    'nt-doimaunotthat3'
  ),
  'san-limousine': pic('interior', 'nt-sanlimo1', 'nt-sanlimo2', 'nt-sanlimo3'),
  'ghe-thuong-gia': pic('interior', 'nt-ghe1', 'nt-ghe2', 'nt-ghe3'),
  'boc-da': pic('interior', 'nt-bocda1', 'nt-bocda2', 'nt-bocda3'),
  'tran-den': pic('interior', 'nt-lednoithat1', 'nt-lednoithat2', 'nt-lednoithat3'),

  // Nhóm cách âm (hiển thị trong tab 5)
  'san-cach-am': pic('interior', 'ca-san1', 'ca-san2', 'ca-san3'),
  'cua-cach-am': pic('interior', 'ca-canh1', 'ca-canh2', 'ca-canh3'),
  'tran-cach-am': pic('interior', 'ca-tran1', 'ca-tran2', 'ca-tran3'),
  'capo-cach-am': pic('interior', 'ca-nocapo1', 'ca-nocapo2', 'ca-nocapo3'),
  'hoc-banh-cach-am': pic('interior', 'ca-hoclop1', 'ca-hoclop2', 'ca-hoclop3'),

  // Tab 6 – Ngoại thất & Khung gầm
  'thanh-giang': pic(
    'exterior',
    'kg-thanhgiang1',
    'kg-thanhgiang2',
    'kg-thanhgiang3'
  ),
  'phuoc-lo-xo': pic('exterior', 'kg-phuoc1', 'kg-phuoc2', 'kg-phuoc3'),
  phanh: pic('exterior', 'kg-phanh1', 'kg-phanh2', 'kg-phanh3'),
  'body-kit': pic('exterior', 'ngth-bodykit1', 'ngth-bodykit2', 'ngth-bodykit3'),
  'mam-lop': pic('exterior', 'ngth-mam1', 'ngth-mam2', 'ngth-mam3'),
  'den-do': pic('exterior', 'ngth-den1', 'ngth-den2', 'ngth-den3'),
  'ong-xa': pic('exterior', 'ngth-ongxa1', 'ngth-ongxa2', 'ngth-ongxa3'),
  'be-buoc-dien': pic('exterior', 'ngth-bebuoc1', 'ngth-bebuoc2', 'ngth-bebuoc3'),
  'cua-hit': pic('exterior', 'ngth-cuahit1'),
  'hoa-nhua-long-ve': pic('exterior', 'ngth-hoanhualongve1'),
  'phu-gam': pic('exterior', 'phugamoto'),

  // Tab 7 – Phụ kiện & Thiết bị
  'man-hinh': pic('accessories', 'pk-manhinh1', 'pk-manhinh2', 'pk-manhinh3'),
  'man-hinh-goi-dau': pic('accessories', 'pk-manhinhgoidau'),
  'android-box': pic('accessories', 'pk-androidbox1', 'pk-androidbox2', 'pk-androidbox3'),
  'camera-hanh-trinh': pic('accessories', 'pk-cameraht1', 'pk-cameraht2', 'pk-cameraht3'),
  'tham-san': pic('accessories', 'pk-thamsan1', 'pk-thamsan2', 'pk-thamsan3'),
  'cam-bien-ap-suat-lop': pic('accessories', 'pk-cambienapsuat', 'pk-cambienapsuat1'),
  'camera-360': pic('accessories', 'pk-cam360', 'pk-cam3601', 'pk-cam3602'),
  'ep-bien-so': pic('accessories', 'pk-bienso'),
  'gia-noc': pic('accessories', 'pk-gianoc1', 'pk-gianoc2'),
  'tem-xe': pic('accessories', 'pk-temxe1', 'pk-temxe2'),
  'kich-binh-bom-lop': pic('accessories', 'kichbinhbomlop'),
  'ung-dung-giao-thong': pic('accessories', 'ungdunghotrogiaothong'),
  'man-hinh-hud': pic('accessories', 'manhinhthongbaogiaothong'),
  'ghe-goi-dau': [pendingImage('Chờ bổ sung ảnh\nghế gối đầu')],
  'ban-lam-viec': pic('accessories', 'banlamviecoto'),
}
