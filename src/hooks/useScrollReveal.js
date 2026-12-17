import { useInView } from 'framer-motion'
import { useRef } from 'react'

/**
 * Returns [ref, isInView] for scroll reveal triggers.
 * @param {object} options - framer-motion useInView options
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px', ...options })
  return [ref, isInView]
}
