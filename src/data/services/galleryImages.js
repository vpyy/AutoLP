// Ảnh dải trượt cho tab 1–3 và bộ 3 ảnh cho từng card hạng mục ở tab 4–7.
const showcaseFiles = import.meta.glob('../../assets/images/showcase/*.jpg', {
  eager: true,
  import: 'default',
})

const demoFiles = import.meta.glob('../../assets/images/demo/**/*.jpg', {
  eager: true,
  import: 'default',
})

const show = (name) => showcaseFiles[`../../assets/images/showcase/${name}.jpg`]
const demo = (folder, name) => demoFiles[`../../assets/images/demo/${folder}/${name}.jpg`]

// 6 ảnh mỗi tab 1–3, hiển thị 4 ảnh/hàng và trượt ngang lặp lại
export const SERVICE_TAB_GALLERY = {
  'phim-cach-nhiet': [
    { src: show('tint-1'), label: 'Dán kính sườn', alt: 'Thi công dán phim cách nhiệt kính sườn' },
    { src: show('tint-2'), label: 'Sấy ép kính chắn gió', alt: 'Sấy ép phim cách nhiệt kính chắn gió' },
    { src: show('tint-3'), label: 'Hiệu ứng sau dán', alt: 'Hiệu ứng kính xe sau khi dán phim cách nhiệt' },
    { src: show('tint-4'), label: 'Phim phản quang', alt: 'Phim cách nhiệt phản quang trên kính sườn' },
    { src: show('tint-5'), label: 'Tầm nhìn trong xe', alt: 'Tầm nhìn từ trong xe với phim tối màu' },
    { src: show('tint-7'), label: 'Kính xe sau thi công', alt: 'Kính sườn xe sedan sau khi dán phim cách nhiệt' },
  ],
  ppf: [
    { src: show('ppf-1'), label: 'Dán PPF nắp capo', alt: 'Dán PPF bảo vệ nắp capo và hông xe' },
    { src: show('ppf-2'), label: 'Bảo vệ cụm đèn', alt: 'Dán PPF bảo vệ cụm đèn pha' },
    { src: show('ppf-3'), label: 'Thi công PPF', alt: 'Kỹ thuật viên thi công PPF xe thể thao' },
    { src: show('ppf-4'), label: 'PPF ướt bề mặt', alt: 'Thi công PPF ướt bề mặt hông xe' },
    { src: show('ppf-6'), label: 'Vuốt ép ôm cua', alt: 'Vuốt ép PPF ôm sát đường nét thân xe' },
    { src: show('ppf-8'), label: 'Bề mặt bóng mịn', alt: 'Bề mặt sơn bóng mịn sau khi dán PPF' },
  ],
  wrap: [
    { src: show('wrap-1'), label: 'Wrap xanh lá bóng', alt: 'Wrap đổi màu xanh lá bóng cho xe' },
    { src: show('wrap-2'), label: 'Dán decal wrap', alt: 'Thi công dán decal wrap màu xanh' },
    { src: show('wrap-3'), label: 'Wrap chuyển sắc', alt: 'Wrap đổi màu chuyển sắc cam đỏ cá tính' },
    { src: show('wrap-4'), label: 'Wrap xám nhám', alt: 'Wrap xám nhám phối sọc vàng nổi bật' },
    { src: show('wrap-6'), label: 'Wrap đổi màu độc đáo', alt: 'Wrap chuyển màu đổi sắc độc đáo' },
    { src: show('wrap-8'), label: 'Wrap xanh ngọc lục bảo', alt: 'Xe sedan wrap đổi màu xanh ngọc lục bảo' },
  ],
}

// 3 ảnh cho mỗi card hạng mục ở tab 4–7 (gồm cả nhóm Cách âm trong tab Nội thất)
export const CATEGORY_CARD_IMAGES = {
  // Tab 4 – Âm thanh
  'loa-canh-cua': [
    demo('am-thanh', 'loa-canh-cua'),
    show('spk-1'),
    show('spk-4'),
  ],
  'loa-tweeter': [
    demo('am-thanh', 'loa-tweeter'),
    show('spk-2'),
    show('spk-3'),
  ],
  subwoofer: [
    demo('am-thanh', 'subwoofer'),
    show('sub-1'),
    show('sub-4'),
  ],
  ampli: [
    demo('am-thanh', 'ampli'),
    show('audio-sys-1'),
    show('audio-sys-2'),
  ],
  dsp: [
    demo('am-thanh', 'dsp'),
    show('audio-sys-5'),
    show('audio-sys-7'),
  ],
  'cach-am-lap-dat': [
    demo('am-thanh', 'cach-am-hop-loa'),
    show('audio-sys-3'),
    demo('cach-am', 'cua'),
  ],

  // Tab 5 – Nội thất
  'doi-mau-noi-that': [
    demo('noi-that', 'doi-mau-noi-that'),
    demo('noi-that', 'boc-da'),
    demo('noi-that', 'tran-den-noi-that'),
  ],
  'san-limousine': [
    demo('noi-that', 'san-limousine'),
    demo('man-hinh', 'tham-san'),
    demo('cach-am', 'san'),
  ],
  'boc-da': [
    demo('noi-that', 'boc-da'),
    demo('noi-that', 'doi-mau-noi-that'),
    demo('noi-that', 'san-limousine'),
  ],
  'tran-den': [
    demo('noi-that', 'tran-den-noi-that'),
    demo('noi-that', 'doi-mau-noi-that'),
    demo('noi-that', 'boc-da'),
  ],

  // Nhóm cách âm (hiển thị trong tab 5)
  'san-cach-am': [
    demo('cach-am', 'san'),
    demo('cach-am', 'step-02-rua-xe'),
    demo('cach-am', 'step-04-danh-bong'),
  ],
  'cua-cach-am': [
    demo('cach-am', 'cua'),
    demo('cach-am', 'step-01-tiep-nhan'),
    demo('cach-am', 'step-03-tay-bui'),
  ],
  'tran-cach-am': [
    demo('cach-am', 'tran'),
    demo('cach-am', 'step-05-phu-bao-ve'),
    demo('cach-am', 'step-06-noi-that'),
  ],
  'capo-cach-am': [
    demo('cach-am', 'capo'),
    demo('cach-am', 'step-01-tiep-nhan'),
    demo('cach-am', 'step-04-danh-bong'),
  ],
  'hoc-banh-cach-am': [
    demo('cach-am', 'hoc-banh'),
    demo('cach-am', 'step-02-rua-xe'),
    demo('cach-am', 'step-07-kinh-mam'),
  ],
  'cop-cach-am': [
    demo('cach-am', 'cop'),
    demo('cach-am', 'step-08-ban-giao'),
    demo('cach-am', 'step-06-noi-that'),
  ],

  // Tab 6 – Ngoại thất & Khung gầm
  'thanh-giang': [
    demo('ngoai-that', 'thanh-giang'),
    demo('ngoai-that', 'phuoc-lo-xo'),
    demo('ngoai-that', 'phanh'),
  ],
  'phuoc-lo-xo': [
    demo('ngoai-that', 'phuoc-lo-xo'),
    demo('ngoai-that', 'mam-lop'),
    demo('ngoai-that', 'thanh-giang'),
  ],
  phanh: [
    demo('ngoai-that', 'phanh'),
    demo('ngoai-that', 'mam-lop'),
    demo('ngoai-that', 'phuoc-lo-xo'),
  ],
  'body-kit': [
    demo('ngoai-that', 'body-kit'),
    show('wrap-1'),
    show('ppf-3'),
  ],
  'mam-lop': [
    demo('ngoai-that', 'mam-lop'),
    demo('ngoai-that', 'phanh'),
    show('ppf-5'),
  ],
  'den-do': [
    demo('ngoai-that', 'den-do'),
    show('led-1'),
    show('led-4'),
  ],
  'ong-xa': [
    demo('ngoai-that', 'ong-xa'),
    demo('ngoai-that', 'body-kit'),
    show('wrap-6'),
  ],

  // Tab 7 – Màn hình & Phụ kiện
  'do-den': [
    demo('man-hinh', 'do-den'),
    show('led-2'),
    show('led-6'),
  ],
  'man-hinh': [
    demo('man-hinh', 'man-hinh'),
    show('scr-1'),
    show('scr-3'),
  ],
  'android-box': [
    demo('man-hinh', 'android-box'),
    show('scr-2'),
    show('scr-5'),
  ],
  'tham-san': [
    demo('man-hinh', 'tham-san'),
    demo('noi-that', 'san-limousine'),
    demo('noi-that', 'doi-mau-noi-that'),
  ],
  'cam-bien-ap-suat-lop': [
    demo('man-hinh', 'cam-bien-ap-suat-lop'),
    demo('ngoai-that', 'mam-lop'),
    demo('man-hinh', 'camera-360'),
  ],
  'am-thanh-phu': [
    demo('man-hinh', 'am-thanh-phu'),
    show('spk-5'),
    show('audio-sys-2'),
  ],
  'camera-360': [
    demo('man-hinh', 'camera-360'),
    show('cam-1'),
    show('cam-4'),
  ],
  'ep-bien-so': [
    demo('man-hinh', 'ep-bien-so'),
    show('cam-6'),
    show('scr-7'),
  ],
}
