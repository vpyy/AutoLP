/**
 * Dữ liệu cho Tab 5 – Nội thất & Cách âm (id: noi-that)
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
    id: 'ghe-thuong-gia',
    name: 'Ghế thương gia',
    description: 'Sofabed, ghế limo MBS',
    image: imgBocDa,
    imageAlt: 'Ghế thương gia Sofabed nội thất ô tô – ảnh minh họa',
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
]

export const INTERIOR_PRICE_TABS = [
  { id: 'tran-den', name: 'Trần & đèn nội thất' },
  { id: 'boc-da', name: 'Bọc ghế da Lavor' },
  { id: 'ghe-thuong-gia', name: 'Ghế Thương Gia' },
  { id: 'san-limousine', name: 'Sàn Limousine' },
  { id: 'doi-mau-noi-that', name: 'Đổi màu nội thất' },
]

export const INTERIOR_PRICE_COLUMNS = [
  { key: 'product', label: 'Tên sản phẩm / dịch vụ', width: '40%' },
  { key: 'unit', label: 'ĐVT', width: '9%', align: 'center' },
  { key: 'price', label: 'Đơn giá tham khảo', width: '20%' },
  { key: 'note', label: 'Ghi chú', width: '31%' },
]

export const INTERIOR_PRICE_ROWS = [
  {
    groupKey: 'doi-mau-noi-that',
    groupTitle: 'Đổi màu nội thất',
    product: 'Bọc da taplo',
    unit: 'Cái',
    price: '4.000.000 đ',
    note: '',
  },
  {
    groupKey: 'doi-mau-noi-that',
    groupTitle: 'Đổi màu nội thất',
    product: 'Đổi màu full 4 cửa (xe 5–7 chỗ)',
    unit: 'Bộ',
    price: '16.000.000 đ',
    note: '',
  },
  {
    groupKey: 'doi-mau-noi-that',
    groupTitle: 'Đổi màu nội thất',
    product: 'Phối màu nội thất theo yêu cầu (taplo, cửa, cột)',
    unit: 'Xe',
    price: 'Liên hệ',
    note: 'Tùy chất liệu & dòng xe',
  },
  {
    groupKey: 'doi-mau-noi-that',
    groupTitle: 'Đổi màu nội thất',
    product: 'May vô lăng',
    unit: 'Cái',
    price: '1.500.000 đ',
    note: '',
  },
  {
    groupKey: 'san-limousine',
    groupTitle: 'Sàn Limousine',
    product: 'Sàn da 360 kèm thảm rối chọn mẫu',
    unit: 'Bộ',
    price: '3.200.000 đ',
    note: '',
  },
  {
    groupKey: 'san-limousine',
    groupTitle: 'Sàn Limousine',
    product: 'Sàn DM 360 kèm rối',
    unit: 'Xe',
    price: '4.500.000 đ',
    note: '',
  },
  {
    groupKey: 'san-limousine',
    groupTitle: 'Sàn Limousine',
    product: 'Sàn gỗ Limousine (xe 5–7 chỗ)',
    unit: 'Xe',
    price: '15.000.000 đ',
    note: '',
  },
  {
    groupKey: 'san-limousine',
    groupTitle: 'Sàn Limousine',
    product: 'Sàn carbon Limousine',
    unit: 'Xe',
    price: '20.000.000 đ',
    note: '',
  },
  {
    groupKey: 'ghe-thuong-gia',
    groupTitle: 'Ghế thương gia & nội thất',
    product: 'Ghế thương gia Sofabed MBS LX600 (Zero Gravity)',
    unit: 'Bộ',
    price: '160.000.000 đ',
    note: 'Full option, bảo hành chính hãng',
  },
  {
    groupKey: 'ghe-thuong-gia',
    groupTitle: 'Ghế thương gia & nội thất',
    product: 'Ghế limo MBS3.0',
    unit: 'Bộ',
    price: '120.000.000 đ',
    note: 'Đã gồm da Nappa 924',
  },
  {
    groupKey: 'ghe-thuong-gia',
    groupTitle: 'Ghế thương gia & nội thất',
    product: 'Ghế thương gia MBS 5.0 BASE',
    unit: 'Bộ',
    price: '85.000.000 đ',
    note: 'Bảo hành 2 năm; hợp nhiều SUV',
  },
  {
    groupKey: 'ghe-thuong-gia',
    groupTitle: 'Ghế thương gia & nội thất',
    product: 'Ghế da Nappa tài phụ Nappa 924 may họa tiết',
    unit: 'Bộ',
    price: '7.500.000 đ',
    note: '',
  },
  {
    groupKey: 'boc-da',
    groupTitle: 'Bọc ghế da Lavor (xe 5 chỗ phổ thông, bảo hành 2 năm)',
    product: 'Da Nappa Lux',
    unit: 'Bộ',
    price: '15.400.000 đ',
    note: '',
  },
  {
    groupKey: 'boc-da',
    groupTitle: 'Bọc ghế da Lavor (xe 5 chỗ phổ thông, bảo hành 2 năm)',
    product: 'Da Milan',
    unit: 'Bộ',
    price: '11.500.000 đ',
    note: '',
  },
  {
    groupKey: 'boc-da',
    groupTitle: 'Bọc ghế da Lavor (xe 5 chỗ phổ thông, bảo hành 2 năm)',
    product: 'Da Milan Tối ưu 1',
    unit: 'Bộ',
    price: '7.600.000 đ',
    note: '60% Milan + 40% Regera',
  },
  {
    groupKey: 'boc-da',
    groupTitle: 'Bọc ghế da Lavor (xe 5 chỗ phổ thông, bảo hành 2 năm)',
    product: 'Da Milan Tối ưu 2',
    unit: 'Bộ',
    price: '6.600.000 đ',
    note: '40% Milan + 60% Regera',
  },
  {
    groupKey: 'boc-da',
    groupTitle: 'Bọc ghế da Lavor (xe 5 chỗ phổ thông, bảo hành 2 năm)',
    product: 'Da Milan Tối ưu 3',
    unit: 'Bộ',
    price: '6.000.000 đ',
    note: '20% Milan + 80% Regera',
  },
  {
    groupKey: 'boc-da',
    groupTitle: 'Bọc ghế da Lavor (xe 5 chỗ phổ thông, bảo hành 2 năm)',
    product: 'Da Regera',
    unit: 'Bộ',
    price: '5.300.000 đ',
    note: '',
  },
  {
    groupKey: 'tran-den',
    groupTitle: 'Trần & đèn nội thất',
    product: 'Trần sao LED (xe 4–7 chỗ)',
    unit: 'Xe',
    price: '6.000.000 đ',
    note: '',
  },
  {
    groupKey: 'tran-den',
    groupTitle: 'Trần & đèn nội thất',
    product: 'Đèn viền Ambient Light (64 màu)',
    unit: 'Xe',
    price: '4.000.000 đ',
    note: '',
  },
  {
    groupKey: 'tran-den',
    groupTitle: 'Trần & đèn nội thất',
    product: 'Trần sao băng rơi / đèn nội thất cao cấp',
    unit: 'Xe',
    price: 'Liên hệ',
    note: 'Tùy cấu hình',
  },
]

export const INTERIOR_PRICE_NOTE =
  'Giá tham khảo theo chất liệu, cấu hình và dòng xe; liên hệ để được khảo sát và báo giá chính xác.'

export const SOUNDDEADENING_CATEGORIES = [
  {
    id: 'san-cach-am',
    name: 'Sàn xe',
    description: 'Vị trí dán chủ lực',
    image: imgCachAmSan,
    imageAlt: 'Cách âm sàn xe ô tô – ảnh minh họa',
    match: 'Sàn',
  },
  {
    id: 'cua-cach-am',
    name: 'Cánh cửa',
    description: 'Cửa trước và cửa sau',
    image: imgCachAmCua,
    imageAlt: 'Cách âm cánh cửa ô tô – ảnh minh họa',
    match: '4 cửa',
  },
  {
    id: 'tran-cach-am',
    name: 'Trần xe',
    description: 'Giảm nhiệt & tiếng gió',
    image: imgCachAmTran,
    imageAlt: 'Cách âm trần xe ô tô – ảnh minh họa',
    match: 'Trần',
  },
  {
    id: 'capo-cach-am',
    name: 'Capo / Vách động cơ',
    description: 'Giảm tiếng ồn động cơ',
    image: imgCachAmCapo,
    imageAlt: 'Cách âm capo vách động cơ ô tô – ảnh minh họa',
    match: 'Nắp capo, chân kính',
  },
  {
    id: 'hoc-banh-cach-am',
    name: 'Hốc bánh',
    description: 'Giảm tiếng đá bắn',
    image: imgCachAmHocBanh,
    imageAlt: 'Cách âm hốc bánh ô tô – ảnh minh họa',
    match: 'Hốc bánh, lồng vè',
  },
]

export const SOUNDDEADENING_BRANDS = [
  {
    id: 'drartex',
    name: 'DrARTEX',
    heading: 'Cách âm DrARTEX (Made in Russia, bảo hành trọn đời)',
    description: '',
    tables: [
      {
        key: 'package',
        title: 'Giá trọn gói',
        columns: [
          { key: 'segment', label: 'Phân khúc xe', width: '34%' },
          {
            key: 'premium',
            label: 'Cao Cấp',
            subtitle: 'Gold HD + Baffle Plus',
            width: '33%',
            align: 'center',
          },
          {
            key: 'super',
            label: 'Siêu Cấp',
            subtitle: 'Gold HD + Baffle Plus + Integra',
            width: '33%',
            align: 'center',
          },
        ],
        rows: [
          {
            segment: 'Xe nhỏ (Kia Morning, Hyundai i10, VinFast Fadil...)',
            premium: '30.500.000 đ',
            super: '33.500.000 đ',
          },
          {
            segment: 'Xe vừa (Sedan, CUV, SUV cỡ vừa...)',
            premium: '37.500.000 đ',
            super: '42.500.000 đ',
          },
          {
            segment: 'Xe lớn (Kia Carnival, VinFast VF9, Toyota Sienna...)',
            premium: '47.500.000 đ',
            super: '53.000.000 đ',
          },
        ],
      },
      {
        key: 'items',
        title: 'Giá lẻ từng hạng mục',
        columns: [
          { key: 'item', label: 'Hạng mục', width: '24%' },
          { key: 'smallPremium', label: 'Nhỏ – Cao Cấp', width: '12.67%', align: 'center' },
          { key: 'smallSuper', label: 'Nhỏ – Siêu Cấp', width: '12.67%', align: 'center' },
          { key: 'mediumPremium', label: 'Vừa – Cao Cấp', width: '12.67%', align: 'center' },
          { key: 'mediumSuper', label: 'Vừa – Siêu Cấp', width: '12.67%', align: 'center' },
          { key: 'largePremium', label: 'Lớn – Cao Cấp', width: '12.66%', align: 'center' },
          { key: 'largeSuper', label: 'Lớn – Siêu Cấp', width: '12.66%', align: 'center' },
        ],
        rows: [
          {
            item: '4 cửa',
            note: '2 lớp Gold HD + 1 lớp Baffle Plus',
            match: '4 cửa',
            smallPremium: '8.000.000 đ',
            smallSuper: '8.000.000 đ',
            mediumPremium: '9.000.000 đ',
            mediumSuper: '9.000.000 đ',
            largePremium: '12.000.000 đ',
            largeSuper: '12.000.000 đ',
          },
          {
            item: 'Sàn',
            note: 'Cao Cấp: Gold HD + Baffle Plus; Siêu Cấp: Gold HD + Integra',
            match: 'Sàn',
            smallPremium: '11.000.000 đ',
            smallSuper: '14.000.000 đ',
            mediumPremium: '14.000.000 đ',
            mediumSuper: '19.000.000 đ',
            largePremium: '17.000.000 đ',
            largeSuper: '22.500.000 đ',
          },
          {
            item: 'Hốc bánh, lồng vè',
            note: '1 lớp Gold HD',
            match: 'Hốc bánh, lồng vè',
            smallPremium: '5.000.000 đ',
            smallSuper: '5.000.000 đ',
            mediumPremium: '7.000.000 đ',
            mediumSuper: '7.000.000 đ',
            largePremium: '8.000.000 đ',
            largeSuper: '8.000.000 đ',
          },
          {
            item: 'Nắp capo, chân kính',
            note: '1 lớp Gold HD',
            match: 'Nắp capo, chân kính',
            smallPremium: '2.500.000 đ',
            smallSuper: '2.500.000 đ',
            mediumPremium: '2.500.000 đ',
            mediumSuper: '2.500.000 đ',
            largePremium: '3.000.000 đ',
            largeSuper: '3.000.000 đ',
          },
          {
            item: 'Trần',
            note: '1 lớp Gold HD + 1 lớp Baffle Plus',
            match: 'Trần',
            smallPremium: '4.000.000 đ',
            smallSuper: '4.000.000 đ',
            mediumPremium: '5.000.000 đ',
            mediumSuper: '5.000.000 đ',
            largePremium: '7.500.000 đ',
            largeSuper: '7.500.000 đ',
          },
        ],
      },
    ],
    note: 'Giá trọn gói và giá lẻ tham khảo theo phân khúc xe; giá trần xe nhỏ và xe lớn áp dụng cho xe không có cửa sổ trời. Liên hệ để được khảo sát và báo giá chính xác theo dòng xe.',
  },
  {
    id: 'vibrofiltr',
    name: 'Vibrofiltr',
    heading: 'Cách âm Vibrofiltr – Gói Tiêu Chuẩn',
    description:
      'Vật liệu châu Âu: giảm rung và cách âm, không mùi, không độc hại, chịu nhiệt tới 140°C, chống nước, chống ẩm, bền đến 20 năm.',
    tables: [
      {
        key: 'standard',
        title: '',
        columns: [
          { key: 'item', label: 'Hạng mục', width: '24%' },
          { key: 'material', label: 'Cấu hình vật liệu', width: '30%' },
          { key: 'small', label: 'Xe nhỏ', width: '23%', align: 'center' },
          { key: 'medium', label: 'Xe vừa', width: '23%', align: 'center' },
        ],
        rows: [
          {
            item: 'Trọn gói 5 hạng mục',
            material: 'Full 5 vị trí',
            match: 'Trọn gói',
            small: '23.000.000 đ',
            medium: { original: '27.000.000 đ', price: '24.300.000 đ' },
          },
          {
            item: '4 cửa',
            material: '2 lớp Vibrofiltr + 1 lớp Dr.ARTEX Baffle Plus',
            match: '4 cửa',
            small: '6.500.000 đ',
            medium: '7.500.000 đ',
          },
          {
            item: 'Sàn',
            material: '1 lớp Vibrofiltr + 1 lớp tiêu âm Integra',
            match: 'Sàn',
            small: '9.000.000 đ',
            medium: '10.000.000 đ',
          },
          {
            item: 'Hốc bánh, lồng vè',
            material: '1 lớp Vibrofiltr',
            match: 'Hốc bánh, lồng vè',
            small: '4.000.000 đ',
            medium: '5.000.000 đ',
          },
          {
            item: 'Nắp capo, chân kính',
            material: '1 lớp Vibrofiltr',
            match: 'Nắp capo, chân kính',
            small: '1.000.000 đ',
            medium: '1.500.000 đ',
          },
          {
            item: 'Trần',
            material: '1 lớp Vibrofiltr',
            match: 'Trần',
            small: '2.500.000 đ',
            medium: '3.000.000 đ',
          },
        ],
      },
    ],
    note: 'Giá trọn gói xe vừa đã ưu đãi -10% còn 24.300.000 đ; giá tham khảo theo cấu hình. Liên hệ để được khảo sát và báo giá chính xác theo dòng xe.',
  },
]
