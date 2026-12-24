// Ảnh mẫu showcase trang Home. Thay ảnh thật: ghi đè file cùng tên trong src/assets/images/showcase/
// hoặc sửa trực tiếp danh sách items bên dưới. `slug` là tab tương ứng trên trang Dịch vụ (/dich-vu#slug).
import home2Img from '../assets/images/demo/home/home2.jpg'

const imageFiles = import.meta.glob('../assets/images/showcase/*.jpg', {
  eager: true,
  import: 'default',
})

const img = (name) => imageFiles[`../assets/images/showcase/${name}.jpg`]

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
    items: [
      { src: img('ppf-1'), cat: 'ppf', label: 'Dán PPF', alt: 'Dán PPF bảo vệ nắp capo và hông xe' },
      { src: img('ppf-2'), cat: 'ppf', label: 'Dán PPF', alt: 'Dán PPF bảo vệ cụm đèn pha' },
      { src: img('ppf-3'), cat: 'ppf', label: 'Dán PPF', alt: 'Kỹ thuật viên thi công PPF xe thể thao' },
      { src: img('ppf-4'), cat: 'ppf', label: 'Dán PPF', alt: 'Thi công PPF ướt bề mặt hông xe' },
      { src: img('ppf-5'), cat: 'ppf', label: 'Dán PPF', alt: 'Bảo vệ đèn pha và cản trước bằng PPF' },
      { src: img('ppf-6'), cat: 'ppf', label: 'Dán PPF', alt: 'Vuốt ép PPF ôm sát đường nét thân xe' },
      { src: img('ppf-7'), cat: 'ppf', label: 'Dán PPF', alt: 'Dán PPF bảo vệ cản sau và hông xe' },
      { src: img('ppf-8'), cat: 'ppf', label: 'Dán PPF', alt: 'Bề mặt sơn bóng mịn sau khi dán PPF' },

      { src: img('tint-1'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Thi công dán phim cách nhiệt kính sườn' },
      { src: img('tint-2'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Sấy ép phim cách nhiệt kính chắn gió' },
      { src: img('tint-3'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Hiệu ứng kính xe sau khi dán phim cách nhiệt' },
      { src: img('tint-4'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Phim cách nhiệt phản quang trên kính sườn' },
      { src: img('tint-5'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Tầm nhìn từ trong xe với phim tối màu' },
      { src: img('tint-6'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Độ tối màu của kính sau dán phim' },
      { src: img('tint-7'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Kính sườn xe sedan sau khi dán phim cách nhiệt' },
      { src: img('tint-8'), cat: 'tint', label: 'Phim Cách Nhiệt', alt: 'Chi tiết bề mặt phim cách nhiệt trên kính xe' },

      { src: img('wrap-1'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Wrap đổi màu xanh lá bóng cho xe' },
      { src: img('wrap-2'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Thi công dán decal wrap màu xanh' },
      { src: img('wrap-3'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Wrap đổi màu chuyển sắc cam đỏ cá tính' },
      { src: img('wrap-4'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Wrap xám nhám phối sọc vàng nổi bật' },
      { src: img('wrap-5'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Dán wrap tím ôm góc cua chi tiết' },
      { src: img('wrap-6'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Wrap chuyển màu đổi sắc độc đáo' },
      { src: img('wrap-7'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Thợ vuốt ép decal wrap màu đỏ cam' },
      { src: img('wrap-8'), cat: 'wrap', label: 'Wrap Đổi Màu', alt: 'Xe sedan wrap đổi màu xanh ngọc lục bảo' },
    ],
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
    items: [
      { src: img('spk-1'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Loa cánh cửa cao cấp' },
      { src: img('spk-2'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Loa tweeter đặt trên taplo' },
      { src: img('spk-3'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Chi tiết mặt lưới loa nâng cấp' },
      { src: img('spk-4'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Cụm loa trên cánh cửa xe' },
      { src: img('spk-5'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Màng loa độ phân giải cao' },
      { src: img('spk-6'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Bộ loa đồng bộ cho hệ thống âm thanh' },
      { src: img('spk-7'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Loa nội thất thương hiệu cao cấp' },
      { src: img('spk-8'), cat: 'spk', label: 'Loa & Tweeter', alt: 'Cụm loa nâng cấp âm thanh xe hơi' },

      { src: img('sub-1'), cat: 'sub', label: 'Subwoofer', alt: 'Lắp subwoofer trong khoang cốp xe' },
      { src: img('sub-2'), cat: 'sub', label: 'Subwoofer', alt: 'Củ loa subwoofer bass mạnh mẽ' },
      { src: img('sub-3'), cat: 'sub', label: 'Subwoofer', alt: 'Thùng subwoofer gọn trong cốp' },
      { src: img('sub-4'), cat: 'sub', label: 'Subwoofer', alt: 'Hệ thống subwoofer độ khoang cốp' },
      { src: img('sub-5'), cat: 'sub', label: 'Subwoofer', alt: 'Cặp subwoofer bass sâu' },
      { src: img('sub-6'), cat: 'sub', label: 'Subwoofer', alt: 'Chi tiết lưới bảo vệ subwoofer' },
      { src: img('sub-7'), cat: 'sub', label: 'Subwoofer', alt: 'Cặp subwoofer bố trí gọn trong cốp sedan' },
      { src: img('sub-8'), cat: 'sub', label: 'Subwoofer', alt: 'Bố trí subwoofer và ampli trong khoang cốp' },

      { src: home2Img, cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Hệ thống âm thanh Rainbow thực tế tại SaiGon Auto Art' },
      { src: img('audio-sys-1'), cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Bố trí ampli và đèn LED trong cốp xe' },
      { src: img('audio-sys-2'), cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Cụm ampli đấu nối gọn gàng' },
      { src: img('audio-sys-3'), cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Độ cụm loa cánh cửa tùy chỉnh' },
      { src: img('audio-sys-4'), cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Dàn loa mở rộng sân khấu âm thanh' },
      { src: img('audio-sys-5'), cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Trưng bày hệ thống âm thanh xe hơi' },
      { src: img('audio-sys-6'), cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Bộ ampli nâng cấp với hộp đế phát sáng LED' },
      { src: img('audio-sys-7'), cat: 'audio-sys', label: 'Hệ Thống Âm Thanh', alt: 'Đấu nối dây nguồn và ampli chuẩn kỹ thuật' },
    ],
  },
  {
    id: 'phu-kien-o-to',
    label: 'Phụ Kiện & Thiết Bị',
    title: 'Phụ Kiện',
    titleAccent: 'Ô Tô',
    description:
      'Màn hình Android, camera hành trình và các thiết bị đèn chiếu sáng giúp việc lái xe tiện nghi và an toàn hơn.',
    defaultSlug: 'man-hinh',
    filters: [
      { id: 'all', label: 'Tất Cả', slug: 'man-hinh' },
      { id: 'scr', label: 'Màn Hình Android', slug: 'man-hinh' },
      { id: 'cam', label: 'Camera Hành Trình', slug: 'man-hinh' },
      { id: 'led', label: 'Đèn Chiếu Sáng', slug: 'ngoai-that' },
    ],
    items: [
      { src: img('scr-1'), cat: 'scr', label: 'Màn Hình Android', alt: 'Màn hình Android tích hợp đa ứng dụng' },
      { src: img('scr-2'), cat: 'scr', label: 'Màn Hình Android', alt: 'Màn hình lớn hỗ trợ bản đồ và đa phương tiện' },
      { src: img('scr-3'), cat: 'scr', label: 'Màn Hình Android', alt: 'Màn hình Android lắp vừa zin taplo' },
      { src: img('scr-4'), cat: 'scr', label: 'Màn Hình Android', alt: 'Màn hình cảm ứng lớn thay thế màn hình zin' },
      { src: img('scr-5'), cat: 'scr', label: 'Màn Hình Android', alt: 'Tích hợp điều khiển trung tâm trên taplo' },
      { src: img('scr-6'), cat: 'scr', label: 'Màn Hình Android', alt: 'Màn hình giải trí trung tâm nội thất xe' },
      { src: img('scr-7'), cat: 'scr', label: 'Màn Hình Android', alt: 'Màn hình đa năng trên taplo xe SUV' },
      { src: img('scr-8'), cat: 'scr', label: 'Màn Hình Android', alt: 'Giao diện bản đồ điều hướng trên màn hình lớn' },

      { src: img('cam-1'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Camera hành trình có màn hình quan sát' },
      { src: img('cam-2'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Thiết bị camera hành trình chuyên nghiệp' },
      { src: img('cam-3'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Lắp camera hành trình gọn sau gương chiếu hậu' },
      { src: img('cam-4'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Camera hành trình bám kính chắn gió' },
      { src: img('cam-5'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Camera gương hành trình quan sát trực tiếp' },
      { src: img('cam-6'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Ghi hình hành trình rõ nét mọi điều kiện sáng' },
      { src: img('cam-7'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Camera hành trình gắn kết hợp gương chiếu hậu' },
      { src: img('cam-8'), cat: 'cam', label: 'Camera Hành Trình', alt: 'Góc ghi hình rộng từ camera hành trình ban đêm' },

      { src: img('led-1'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Độ đèn LED DRL ánh sáng cá tính' },
      { src: img('led-2'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Nâng cấp cụm đèn pha LED hiện đại' },
      { src: img('led-3'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Độ đèn vòng thiên thần đa màu' },
      { src: img('led-4'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Bóng đèn trợ sáng và đèn sương mù' },
      { src: img('led-5'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Cụm bi cầu đèn pha chiếu sáng sắc nét' },
      { src: img('led-6'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Đèn pha LED tăng cường quang đạo' },
      { src: img('led-7'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Dải LED định vị ban ngày trên đầu xe' },
      { src: img('led-8'), cat: 'led', label: 'Đèn Chiếu Sáng', alt: 'Cường độ sáng mạnh của đèn pha nâng cấp' },
    ],
  },
]
