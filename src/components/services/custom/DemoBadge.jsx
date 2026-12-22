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
        background: 'rgba(28,28,28,0.85)',
        color: '#A3A3A3',
        border: '1px solid #2A2A2A',
      }}
      aria-label={text}
    >
      {text}
    </span>
  )
}
