/**
 * Dữ liệu cho Tab 4 – Âm thanh ô tô (id: am-thanh)
 * Giá có sẵn từ chủ dự án được giữ nguyên; giá bổ sung là giá tham khảo thị trường đã làm tròn.
 */
import bannerImg from '../../assets/images/demo/am-thanh/banner.jpg'
import imgLoaCanhCua from '../../assets/images/demo/am-thanh/loa-canh-cua.jpg'
import imgLoaTweeter from '../../assets/images/demo/am-thanh/loa-tweeter.jpg'
import imgSubwoofer from '../../assets/images/demo/am-thanh/subwoofer.jpg'
import imgAmpli from '../../assets/images/demo/am-thanh/ampli.jpg'
import imgDsp from '../../assets/images/demo/am-thanh/dsp.jpg'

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
    priceTab: 'loa',
  },
  {
    id: 'loa-tweeter',
    name: 'Loa tweeter & loa trung',
    description: 'Lắp cột A, taplo',
    image: imgLoaTweeter,
    imageAlt: 'Loa tweeter lắp cột A taplo ô tô – ảnh minh họa',
    priceTab: 'loa',
  },
  {
    id: 'subwoofer',
    name: 'Loa Sub',
    description: 'Hộp sub, sub gầm ghế, sub cốp',
    image: imgSubwoofer,
    imageAlt: 'Subwoofer hộp lắp cốp hoặc gầm ghế xe ô tô – ảnh minh họa',
    priceTab: 'loa-sub',
  },
  {
    id: 'ampli',
    name: 'Amply',
    description: 'Lắp dưới ghế hoặc cốp',
    image: imgAmpli,
    imageAlt: 'Amply 4 kênh âm thanh ô tô – ảnh minh họa',
    priceTab: 'amply',
  },
  {
    id: 'dsp',
    name: 'DSP',
    description: 'Bộ xử lý tín hiệu âm thanh kỹ thuật số',
    image: imgDsp,
    imageAlt: 'DSP bộ xử lý tín hiệu âm thanh số ô tô – ảnh minh họa',
    priceTab: 'dsp',
  },
]

export const AUDIO_PRICE_NOTE =
  'Giá phụ thuộc vào cấu hình loa – amply – DSP, dòng xe và tình trạng thực tế. Âm thanh hay còn phụ thuộc vào khâu lắp đặt, đấu dây và căn chỉnh DSP; liên hệ để được khảo sát và báo giá chính xác.'

export const AUDIO_PRICE_TABS = [
  {
    id: 'loa',
    name: 'Loa',
    rows: [
      { product: 'Loa phân tần Focal 165AS', unit: 'Bộ', price: '8.500.000 đ', note: '' },
      { product: 'Loa đồng trục Focal 165AC', unit: 'Bộ', price: '6.500.000 đ', note: '' },
      { product: 'Loa 2way Focal PS 165 FXE', unit: 'Bộ', price: '17.500.000 đ', note: '' },
      { product: 'Loa 2way Focal SlateFiber 165 SF', unit: 'Bộ', price: '12.000.000 đ', note: '' },
      { product: 'Loa trung tâm Focal SlateFiber 65 SF', unit: 'Cái', price: '4.500.000 đ', note: '' },
      { product: 'Loa Focal 130 AS', unit: 'Bộ', price: '7.500.000 đ', note: '' },
      { product: 'Loa phân tần Focal ASE165', unit: 'Bộ', price: '5.000.000 đ', note: '' },
      { product: 'Loa Focal ACX100', unit: 'Bộ', price: '3.500.000 đ', note: '' },
      { product: 'Loa Auditor ASE 130', unit: 'Bộ', price: '4.500.000 đ', note: '' },
      { product: 'Loa phân tần Harman Kardon Flow 600 CF', unit: 'Bộ', price: '16.500.000 đ', note: '' },
      { product: 'Loa mid Harman Kardon Flow 300S', unit: 'Bộ', price: '8.500.000 đ', note: '' },
      { product: 'Loa sau đồng trục Harman Fit 6F', unit: 'Bộ', price: '6.850.000 đ', note: '' },
      { product: 'Loa Rainbow đồng trục X165A', unit: 'Bộ', price: '3.000.000 đ', note: '' },
      {
        product: 'Loa đồng trục Rainbow 165S',
        unit: 'Bộ',
        price: '1.500.000 đ',
        note: 'Hàng tặng kèm theo combo âm thanh',
      },
    ],
  },
  {
    id: 'loa-sub',
    name: 'Loa sub',
    rows: [
      { product: 'Loa sub Focal ISUB ACTIVE', unit: 'Bộ', price: '12.500.000 đ', note: '' },
      { product: 'Sub Harman FeeL', unit: 'Cái', price: '9.500.000 đ', note: '' },
      { product: 'Sub Awave V13 Pro', unit: 'Cái', price: '6.900.000 đ', note: '' },
      {
        product: 'Combo loa sub Isotec + midtreb + dây nguồn, cầu chì, jack DSP',
        unit: 'Bộ',
        price: '12.500.000 đ',
        note: '',
      },
    ],
  },
  {
    id: 'amply',
    name: 'Amply',
    rows: [
      {
        product: 'Amply 4 kênh Zapco ST-A1',
        unit: 'Cái',
        price: '4.000.000 đ',
        note: 'Giá tham khảo thị trường',
      },
      {
        product: 'Amply 4 kênh Helix M FOUR',
        unit: 'Cái',
        price: '14.000.000 đ',
        note: 'Giá tham khảo thị trường',
      },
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
      {
        product: 'Amply 4 kênh Focal FPX 4.800',
        unit: 'Cái',
        price: 'Liên hệ',
        note: 'Giá thị trường chưa ổn định',
      },
      {
        product: 'Amply 4 kênh Audison SR 4.500',
        unit: 'Cái',
        price: 'Liên hệ',
        note: 'Giá thị trường chưa ổn định',
      },
    ],
  },
  {
    id: 'dsp',
    name: 'DSP',
    rows: [
      { product: 'DSP Mosconi PICO 8/10 V2', unit: 'Cái', price: '35.900.000 đ', note: '' },
      { product: 'Điều khiển DSP Mosconi GLADIATOR', unit: 'Cái', price: '7.500.000 đ', note: '' },
      { product: 'DSP Awave 10 Dmax', unit: 'Xe', price: '19.800.000 đ', note: '' },
      { product: 'Điều khiển DSP Awave', unit: 'Cái', price: '2.650.000 đ', note: '' },
      { product: 'DSP Zapco + khiển', unit: 'Bộ', price: '10.000.000 đ', note: '' },
    ],
  },
]
