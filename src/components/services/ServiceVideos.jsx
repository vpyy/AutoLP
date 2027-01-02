/**
 * ServiceVideos – section "Video thực tế" (nhúng Facebook) ở cuối mỗi tab dịch vụ.
 * Mỗi tab lấy 4 embed riêng từ src/data/videos.js theo serviceId.
 */
import { motion } from 'framer-motion'
import SectionTitle from '../common/SectionTitle'
import { SERVICE_VIDEOS_BY_SERVICE } from '../../data/videos'

const FRAME_WIDTH = 230
// Cùng tỉ lệ khung reel dọc 267×476 để reel và bài đăng có kích thước đồng nhất
const FRAME_HEIGHT = 410

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

function VideoEmbed({ video }) {
  const scale = FRAME_WIDTH / video.width
  const offsetTop = Math.max(0, (FRAME_HEIGHT - video.height * scale) / 2)

  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: FRAME_WIDTH,
        maxWidth: '100%',
        height: FRAME_HEIGHT,
        border: '1px solid #141414',
        background: '#FFFFFF',
      }}
    >
      <iframe
        src={video.src}
        title={video.title}
        width={video.width}
        height={video.height}
        scrolling="no"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        style={{
          border: 'none',
          overflow: 'hidden',
          display: 'block',
          position: 'absolute',
          top: offsetTop,
          left: 0,
          width: video.width,
          height: video.height,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      />
    </div>
  )
}

export default function ServiceVideos({ serviceId, videos }) {
  const items = videos ?? SERVICE_VIDEOS_BY_SERVICE[serviceId] ?? []
  if (!items.length) return null

  return (
    <motion.section {...fadeUp} aria-label="Video thực tế SaiGon Auto Art">
      <SectionTitle
        label="Video Thực Tế"
        title="Quá Trình"
        titleAccent="Thi Công"
        subtitle="Hình ảnh và video thực tế từ các bài đăng trên fanpage Facebook của SaiGon Auto Art."
        className="mb-8"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start justify-items-center max-w-[1040px] mx-auto">
        {items.map((video) => (
          <VideoEmbed key={video.id} video={video} />
        ))}
      </div>
    </motion.section>
  )
}
