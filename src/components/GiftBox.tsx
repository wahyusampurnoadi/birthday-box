'use client'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  opened: boolean
  onClick: () => void
}

export default function GiftBox({ opened, onClick }: Props) {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px] h-[240px] [perspective:1200px] select-none">
      {/* glow */}
      <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-pink-400/20 via-fuchsia-400/20 to-indigo-400/20 blur-2xl" />

      <button
        onClick={onClick}
        className="relative block h-full w-full focus:outline-none"
        aria-label="Open gift box"
      >
        {/* ===== BASE BOX WRAPPER ===== */}
        <div className="absolute inset-x-0 bottom-0 h-[160px]">
          {/* base box */}
          <div className="absolute inset-0 rounded-b-2xl bg-gradient-to-b from-rose-400 to-rose-600 shadow-2xl ring-1 ring-white/20" />

          {/* vertical ribbon (kuning) */}
          <div className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 h-full w-8 rounded bg-gradient-to-b from-yellow-300 to-yellow-500 shadow" />
        </div>

        {/* ===== LID / TUTUP ===== */}
        <motion.div
          initial={false}
          animate={opened ? { rotateX: 165, y: -12 } : { rotateX: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 16 }}
          style={{ transformStyle: 'preserve-3d', transformOrigin: 'bottom center' }}
          className="absolute left-1/2 top-0 h-[64px] w-[calc(100%+16px)] -translate-x-1/2 rounded-t-2xl bg-gradient-to-b from-rose-300 to-rose-500 shadow-2xl ring-1 ring-white/20"
        >
          {/* vertical ribbon on lid (kuning) */}
          <div className="absolute left-1/2 top-0 h-full w-8 -translate-x-1/2 rounded-b bg-gradient-to-b from-yellow-300 to-yellow-500" />
        </motion.div>

        {/* sparkle saat terbuka */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2"
            >
              <div className="h-20 w-[70%] animate-pulse bg-gradient-to-r from-fuchsia-300/40 via-pink-300/40 to-amber-300/40 blur-xl" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}
