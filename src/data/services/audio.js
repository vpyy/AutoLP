/**
 * Dữ liệu cho Tab 4 – Âm thanh ô tô (id: am-thanh)
 * Tất cả giá là "Liên hệ" – không bịa số.
 */
import bannerImg from '../../assets/images/demo/am-thanh/banner.jpg'
import imgLoaCanhCua from '../../assets/images/demo/am-thanh/loa-canh-cua.jpg'
import imgLoaTweeter from '../../assets/images/demo/am-thanh/loa-tweeter.jpg'
import imgSubwoofer from '../../assets/images/demo/am-thanh/subwoofer.jpg'
import imgAmpli from '../../assets/images/demo/am-thanh/ampli.jpg'
import imgDsp from '../../assets/images/demo/am-thanh/dsp.jpg'
import imgCachAmHopLoa from '../../assets/images/demo/am-thanh/cach-am-hop-loa.jpg'

export const AUDIO_BANNER = {
  image: bannerImg,
  imageAlt: 'Hệ thống âm thanh ô tô cao cấp – ảnh minh họa',
}

export const AUDIO_CATEGORIES = [
  {
    id: 'loa-canh-cua',
    name: 'Loa cánh cửa',
    description: 'Lắp tại cánh cửa trước/sau',
    image: imgLoaCanhCua,
    imageAlt: 'Loa component 2 đường lắp cánh cửa ô tô – ảnh minh họa',
  },
  {
    id: 'loa-tweeter',
    name: 'Loa tweeter & loa trung',
    description: 'Lắp cột A, taplo',
    image: imgLoaTweeter,
    imageAlt: 'Loa tweeter lắp cột A taplo ô tô – ảnh minh họa',
  },
  {
    id: 'subwoofer',
    name: 'Loa Sub',
    description: 'Hộp sub, sub gầm ghế, sub cốp',
    image: imgSubwoofer,
    imageAlt: 'Subwoofer hộp lắp cốp hoặc gầm ghế xe ô tô – ảnh minh họa',
  },
  {
    id: 'ampli',
    name: 'Ampli',
    description: 'Lắp dưới ghế hoặc cốp',
    image: imgAmpli,
    imageAlt: 'Ampli 4 kênh âm thanh ô tô – ảnh minh họa',
  },
  {
    id: 'dsp',
    name: 'Bộ xử lý tín hiệu DSP',
    description: 'Lắp taplo hoặc dưới ghế',
    image: imgDsp,
    imageAlt: 'DSP bộ xử lý tín hiệu âm thanh số ô tô – ảnh minh họa',
  },
  {
    id: 'cach-am-lap-dat',
    name: 'Cách âm & Lắp đặt',
    description: 'Trọn gói khoang lắp loa',
    image: imgCachAmHopLoa,
    imageAlt: 'Cách âm hộp loa lắp đặt trọn gói âm thanh ô tô – ảnh minh họa',
  },
]

// Các cột bảng DataTable
export const AUDIO_TABLE_COLUMNS = [
  { key: 'category', label: 'Hạng mục' },
  { key: 'position', label: 'Vị trí lắp' },
  { key: 'brand', label: 'Hãng (mẫu)' },
  { key: 'product', label: 'Sản phẩm / Gói' },
  { key: 'price', label: 'Giá' },
]

/** group tương ứng id của category để lọc */
export const AUDIO_TABLE_ROWS = [
  {
    group: 'loa-canh-cua',
    category: 'Loa cánh cửa',
    position: 'Cánh cửa trước',
    brand: 'Focal',
    product: 'Loa component 2 đường – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'loa-canh-cua',
    category: 'Loa cánh cửa',
    position: 'Cánh cửa trước + sau',
    brand: 'Hertz / Alpine / Pioneer',
    product: 'Loa coaxial / component – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'loa-tweeter',
    category: 'Loa tweeter',
    position: 'Cột A / taplo',
    brand: 'Morel',
    product: 'Tweeter – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'subwoofer',
    category: 'Sub',
    position: 'Cốp / gầm ghế',
    brand: 'JL Audio',
    product: 'Sub hộp – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'subwoofer',
    category: 'Sub gầm ghế',
    position: 'Dưới ghế lái / phụ',
    brand: 'Rockford Fosgate',
    product: 'Sub gầm ghế – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'ampli',
    category: 'Ampli',
    position: 'Dưới ghế / cốp',
    brand: 'Audison',
    product: 'Ampli 4 kênh – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'dsp',
    category: 'DSP',
    position: 'Taplo / dưới ghế',
    brand: 'Hertz / Helix',
    product: 'DSP – cần cập nhật',
    price: 'Liên hệ',
  },
  {
    group: 'cach-am-lap-dat',
    category: 'Gói lắp đặt',
    position: 'Toàn xe',
    brand: '[Cần cập nhật]',
    product: 'Cơ bản / Trung cấp / Cao cấp',
    price: 'Liên hệ',
  },
]
