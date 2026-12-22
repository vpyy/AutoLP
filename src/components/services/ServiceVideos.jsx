/**
 * ServiceVideos – section "Video thực tế" (nhúng Facebook) đặt ngay dưới bảng giá.
 * Dữ liệu video: src/data/videos.js
 */
import { motion } from 'framer-motion'
import SectionTitle from '../common/SectionTitle'
import { SERVICE_VIDEOS } from '../../data/videos'

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

function VideoEmbed({ video }) {
  return (
    <div
      className="mx-auto w-full max-w-[320px] overflow-hidden"
      style={{
        aspectRatio: `${video.width} / ${video.height}`,
        border: '1px solid #E6DECB',
        background: '#FAF7F0',
      }}
    >
      <iframe
        src={video.src}
        title={video.title}
        width={video.width}
        height={video.height}
        className="block w-full h-full"
        style={{ border: 'none', overflow: 'hidden' }}
        scrolling="no"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />
    </div>
  )
}

export default function ServiceVideos({ videos = SERVICE_VIDEOS }) {
  if (!videos?.length) return null

  return (
    <motion.section {...fadeUp} aria-label="Video thực tế SaiGon AutoArt">
      <SectionTitle
        label="Video Thực Tế"
        title="Quá Trình"
        titleAccent="Thi Công"
        subtitle="Hình ảnh và video thực tế từ các bài đăng trên fanpage Facebook của SaiGon AutoArt."
        className="mb-8"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videos.map((video) => (
          <VideoEmbed key={video.id} video={video} />
        ))}
      </div>
    </motion.section>
  )
}
