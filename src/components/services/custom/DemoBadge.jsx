/**
 * DemoBadge – nhãn nhỏ đánh dấu ảnh minh họa hoặc dữ liệu mẫu.
 * variant: 'image' | 'data'
 */
export default function DemoBadge({ variant = 'image', className = '' }) {
  const text =
    variant === 'data'
      ? 'Dữ liệu mẫu – cần xác nhận'
      : 'Ảnh minh họa'

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-sm select-none ${className}`}
      style={{
        background: 'rgba(255,255,255,0.92)',
        color: '#4A463E',
        border: '1px solid #E6DECB',
      }}
      aria-label={text}
    >
      {text}
    </span>
  )
}
