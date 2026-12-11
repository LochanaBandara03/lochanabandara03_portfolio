'use client'

import { motion } from 'framer-motion'

export default function SumiBrushDivider() {
  return (
    <div aria-hidden="true" className="max-w-5xl mx-auto px-5 sm:px-8">
      <svg
        viewBox="0 0 1000 18"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-3.5 overflow-visible"
      >
        <motion.path
          d="M 0 9 Q 180 4, 380 9 T 760 8 Q 900 11, 1000 9"
          stroke="#141413"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 40 12 Q 260 10, 520 11 T 940 10"
          stroke="#141413"
          strokeOpacity="0.09"
          strokeWidth="0.7"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  )
}
