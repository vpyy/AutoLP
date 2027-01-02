/**
 * Dữ liệu cho Tab 4 – Âm thanh ô tô (id: am-thanh)
 * Chỉ gồm 4 thương hiệu: Rainbow, Rockpower, Mosconi, Quartorigo.
 * Giá có sẵn từ chủ dự án được giữ nguyên; giá bổ sung là giá tham khảo thị trường.
 */
import { FOLDER_IMAGES } from './galleryImages'
import rainbowLogo from '../../assets/images/logoslide/raibow.png'
import rockpowerLogo from '../../assets/images/logoslide/rockpower.png'
import mosconiLogo from '../../assets/images/logoslide/mosconi.png'
import quartorigoLogo from '../../assets/images/logoslide/quatarigor.jpg'

const AUDIO_IMAGES = FOLDER_IMAGES.audio

export const AUDIO_BRANDS = [
  { name: 'Rainbow', logo: rainbowLogo },
  { name: 'Rockpower', logo: rockpowerLogo },
  { name: 'Mosconi', logo: mosconiLogo },
  { name: 'Quartorigo', logo: quartorigoLogo },
]

export const AUDIO_BANNER = {
  image: AUDIO_IMAGES['loa1'],
  imageAlt: 'Hệ thống âm thanh ô tô cao cấp – SaiGon Auto Art',
}

export const AUDIO_CATEGORIES = [
  {
    id: 'loa-canh-cua',
    name: 'Loa cánh cửa',
    description: 'Lắp tại cánh cửa trước/sau',
    image: AUDIO_IMAGES['loamoi1'],
    imageAlt: 'Loa component 2 đường lắp cánh cửa ô tô – SaiGon Auto Art',
    priceTab: 'loa',
  },
  {
    id: 'loa-tweeter',
    name: 'Loa tweeter & loa trung',
    description: 'Lắp cột A, taplo',
    image: AUDIO_IMAGES['loamoi2'],
    imageAlt: 'Loa tweeter lắp cột A taplo ô tô – SaiGon Auto Art',
    priceTab: 'loa',
  },
  {
    id: 'subwoofer',
    name: 'Loa Sub',
    description: 'Hộp sub, sub gầm ghế, sub cốp',
    image: AUDIO_IMAGES['loasub2'],
    imageAlt: 'Subwoofer hộp lắp cốp hoặc gầm ghế xe ô tô – SaiGon Auto Art',
    priceTab: 'loa-sub',
  },
  {
    id: 'ampli',
    name: 'Amply',
    description: 'Lắp dưới ghế hoặc cốp',
    image: AUDIO_IMAGES['loa-amply1'],
    imageAlt: 'Amply 4 kênh âm thanh ô tô – SaiGon Auto Art',
    priceTab: 'amply',
  },
  {
    id: 'dsp',
    name: 'DSP',
    description: 'Bộ xử lý tín hiệu âm thanh kỹ thuật số',
    image: AUDIO_IMAGES['loadsp1'],
    imageAlt: 'DSP bộ xử lý tín hiệu âm thanh số ô tô – SaiGon Auto Art',
    priceTab: 'dsp',
  },
]

export const AUDIO_PRICE_NOTE =
  'Giá tham khảo theo cấu hình loa – amply – DSP của Rainbow, Rockpower, Mosconi, Quartorigo, dòng xe và tình trạng thực tế. Âm thanh hay còn phụ thuộc vào khâu lắp đặt, đấu dây và căn chỉnh DSP; liên hệ để được khảo sát và báo giá chính xác.'

export const AUDIO_PRICE_TABS = [
  {
    id: 'loa',
    name: 'Loa',
    rows: [
      { product: 'Loa Rainbow EL-X165A – 2 way 6.5"', unit: 'Bộ', price: '2.500.000 đ', note: '' },
      { product: 'Loa Rainbow EL-C260A – 2 way 6.5"', unit: 'Bộ', price: '3.500.000 đ', note: '' },
      { product: 'Loa Rainbow EL-C260S – 2 way 6.5"', unit: 'Bộ', price: '2.500.000 đ', note: '' },
      {
        product: 'Loa Rainbow SL-C6.2 – 2 way 6.5"',
        unit: 'Bộ',
        price: '6.600.000 đ',
        note: 'Giá tham khảo thị trường',
      },
      { product: 'Loa Rainbow đồng trục X165A', unit: 'Bộ', price: '3.000.000 đ', note: '' },
      {
        product: 'Loa Rainbow đồng trục 165S',
        unit: 'Bộ',
        price: '1.500.000 đ',
        note: 'Hàng tặng kèm theo combo âm thanh',
      },
      {
        product: 'Loa Quartorigo Overture 6.5" màng giấy',
        unit: 'Bộ',
        price: '10.500.000 đ',
        note: 'Made in Italy',
      },
      {
        product: 'Loa Quartorigo Overture Midrange 3.5"',
        unit: 'Cái',
        price: '3.500.000 đ',
        note: 'Lắp center / midrange 3.5 inch',
      },
    ],
  },
  {
    id: 'loa-sub',
    name: 'Loa sub',
    rows: [
      {
        product: 'Sub điện gầm ghế Rainbow MK2 (6x8", 120W RMS)',
        unit: 'Bộ',
        price: '5.800.000 đ',
        note: 'Cắm giắc zin theo xe',
      },
      {
        product: 'Sub điện gầm ghế Rockpower R7 (120W RMS – 360W max)',
        unit: 'Bộ',
        price: '4.400.000 đ',
        note: 'Giá tham khảo thị trường',
      },
    ],
  },
  {
    id: 'amply',
    name: 'Amply',
    rows: [
      {
        product: 'Amply 4 kênh Mosconi One 80.4',
        unit: 'Cái',
        price: '17.500.000 đ',
        note: 'Giá tham khảo thị trường',
      },
      {
        product: 'Amply 4 kênh Mosconi One 130.4',
        unit: 'Cái',
        price: '21.000.000 đ',
        note: 'Giá tham khảo thị trường',
      },
    ],
  },
  {
    id: 'dsp',
    name: 'DSP',
    rows: [
      { product: 'DSP Mosconi PICO 8/10 V2', unit: 'Cái', price: '35.900.000 đ', note: '' },
      { product: 'Điều khiển DSP Mosconi GLADIATOR', unit: 'Cái', price: '7.500.000 đ', note: '' },
      {
        product: 'Rainbow DSP tích hợp amplifier',
        unit: 'Cái',
        price: '6.900.000 đ',
        note: 'DSP kiêm ampli',
      },
    ],
  },
  {
    id: 'phu-kien',
    name: 'Phụ kiện & lắp đặt',
    rows: [
      { product: 'Cầu chì, dây nguồn', unit: 'Bộ', price: '500.000 đ', note: '' },
      { product: 'Dây DSP', unit: 'Bộ', price: '800.000 đ', note: '' },
      { product: 'Dây tín hiệu', unit: 'Bộ', price: '500.000 đ', note: '' },
      {
        product: 'Công lắp đặt và căn chỉnh âm thanh',
        unit: 'Gói',
        price: '2.520.000 đ – 3.280.000 đ',
        note: 'Tùy cấu hình thiết bị',
      },
      {
        product: 'Rainbow DRC – bộ điều khiển từ xa kỹ thuật số',
        unit: 'Cái',
        price: '3.500.000 đ',
        note: 'Phụ kiện điều khiển âm thanh Rainbow',
      },
      {
        product: 'Kiểm tra loa bên phụ trước bị rè, LED nội thất taplo không sáng',
        unit: 'Xe',
        price: '0 đ',
        note: 'Hỗ trợ kiểm tra kỹ thuật',
      },
    ],
  },
]
