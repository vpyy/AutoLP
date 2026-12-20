/**
 * Gallery data.
 * Replace src/thumb with actual project photos.
 * category must match a SERVICE_TABS slug or 'all'.
 */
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

// size: 'wide' (span 2 cols) | 'tall' (span 2 rows) | 'normal'
export const GALLERY_ITEMS = [
  {
    id: 'g01',
    src: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=600&q=75',
    alt: 'BMW nâng cấp ngoại thất – SaiGon AutoArt',
    category: 'ngoai-that',
    size: 'wide',
  },
  {
    id: 'g02',
    src: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?w=600&q=75',
    alt: 'Dán PPF Mercedes – SaiGon AutoArt',
    category: 'ppf',
    size: 'normal',
  },
  {
    id: 'g03',
    src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=75',
    alt: 'Ferrari chi tiết ngoại thất',
    category: 'ngoai-that',
    size: 'tall',
  },
  {
    id: 'g04',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
    alt: 'Bọc ghế da nội thất cao cấp',
    category: 'noi-that',
    size: 'normal',
  },
  {
    id: 'g05',
    src: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=75',
    alt: 'Wrap đổi màu xe thể thao',
    category: 'wrap',
    size: 'wide',
  },
  {
    id: 'g06',
    src: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=600&q=75',
    alt: 'Chăm sóc và đánh bóng xe',
    category: 'cach-am',
    size: 'normal',
  },
  {
    id: 'g07',
    src: 'https://images.unsplash.com/photo-1617469955236-c6b5eb5de5e1?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1617469955236-c6b5eb5de5e1?w=600&q=75',
    alt: 'Xe sang trọng ban đêm – PPF',
    category: 'ppf',
    size: 'tall',
  },
  {
    id: 'g08',
    src: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?w=600&q=75',
    alt: 'Xe thể thao góc rộng',
    category: 'ngoai-that',
    size: 'normal',
  },
  {
    id: 'g09',
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=75',
    alt: 'Nội thất xe sang trọng',
    category: 'noi-that',
    size: 'normal',
  },
  {
    id: 'g10',
    src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=75',
    alt: 'Siêu xe thể thao',
    category: 'ngoai-that',
    size: 'wide',
  },
  {
    id: 'g11',
    src: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1536700503491-04b3f68b4bfc?w=600&q=75',
    alt: 'Chi tiết mâm xe nâng cấp',
    category: 'ngoai-that',
    size: 'normal',
  },
  {
    id: 'g12',
    src: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=600&q=75',
    alt: 'Polishing làm bóng sơn',
    category: 'cach-am',
    size: 'normal',
  },
]
