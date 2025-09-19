'use client'
import { useEffect, useRef, useState } from 'react'
import GiftBox from '../components/GiftBox'
import Fireworks from '../components/Fireworks'
import { motion, AnimatePresence } from 'framer-motion'

const PIN_CODE = '0703'
const PIN_HINT = 'Clue: Tanggal & bulan jadian 😉' // <- ubah isi petunjuk di sini
const WA_NUMBER = '6281228817085'

export default function Page() {
  const [opened, setOpened] = useState(false)
  const [showFireworks, setShowFireworks] = useState(false)
  const [showMessage, setShowMessage] = useState(false)

  const [askPin, setAskPin] = useState(false)
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  const [userMsg, setUserMsg] = useState(
    ''
  )

  // --- HINT state ---
  const [showHint, setShowHint] = useState(false)

  const handleRequestOpen = () => {
    if (!opened) setAskPin(true)
  }

  const verifyPin = () => {
    if (pin === PIN_CODE) {
      setAskPin(false)
      setPinError('')
      setOpened(true)
      setShowFireworks(true)
      setTimeout(() => setShowMessage(true), 600)
    } else {
      setPinError('PIN salah, coba lagi.')
      setPin('')
      inputRef.current?.focus()
    }
  }

  useEffect(() => {
    if (!askPin) return
    if (pin.length === PIN_CODE.length) setTimeout(verifyPin, 120)
    else if (pinError) setPinError('')
  }, [pin, askPin])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!askPin) return
      if (/^[0-9]$/.test(e.key)) setPin((p) => (p + e.key).slice(0, PIN_CODE.length))
      if (e.key === 'Backspace') setPin((p) => p.slice(0, -1))
      if (e.key === 'Enter') verifyPin()
      if (e.key === 'Escape') setAskPin(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [askPin, pin])

  useEffect(() => {
    if (askPin) setTimeout(() => inputRef.current?.focus(), 50)
  }, [askPin])

  const sendToWhatsApp = () => {
    const text = encodeURIComponent(userMsg.trim() || 'Selamat ulang tahun! 🎉')
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main
      className={`relative min-h-screen overflow-x-hidden pt-20 ${
        showMessage ? 'pb-[max(8rem,env(safe-area-inset-bottom))]' : 'pb-24'
      }`}
    >
      {/* background gradasi pink + dot */}
      <div
        className="
          fixed inset-0 z-0
          [background-image:
            linear-gradient(180deg,#fff0f7 0%,#ffd7ec 35%,#ffb7df 70%,#ffa0d6 100%),
            radial-gradient(rgba(255,255,255,0.8)_1px,transparent_1px)
          ]
          [background-size:auto,22px_22px]
          [background-position:0_0,0_0]
          [background-repeat:no-repeat,repeat]
        "
      />

      {/* fireworks */}
      <AnimatePresence>{showFireworks && <Fireworks running />}</AnimatePresence>

      {/* HERO */}
      {!opened && (
        <div className="relative z-20 mx-auto max-w-5xl px-6">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8 text-center text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
          >
            Tap/klik untuk membuka kadonya 🎁
          </motion.h1>

          <div className="flex items-center justify-center">
            <GiftBox opened={opened} onClick={handleRequestOpen} />
          </div>
        </div>
      )}

      {/* UCAPAN */}
      {showMessage && (
        <div className="relative z-20 mx-auto mt-4 w-full max-w-2xl px-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 140, damping: 16 }}
            className="mb-24 rounded-3xl bg-white/90 text-gray-900 shadow-2xl ring-1 ring-black/5"
          >
            <div className="space-y-5 p-6 sm:p-8">
              <div className="text-center">
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                    Selamat Ulang Tahun Septul!
                  </span>{' '}
                  🥳
                </h2>
                <p className="mt-3 text-base sm:text-lg text-gray-800">
                  Semoga sehat, berkah, dan semua harapanmu tercapai tahun ini.
                </p>
              </div>

              {/* foto kecil */}
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/foto1.jpg"
                  alt="Foto Ulang Tahun"
                  className="w-48 h-48 object-cover rounded-2xl ring-1 ring-black/10 shadow"
                  loading="lazy"
                />
              </div>

              {/* Balas ke WA */}
              <div>
                <label className="mb-2 block text-sm text-gray-700">
                  Balas ucapan (akan dikirim ke WhatsApp):
                </label>
                <textarea
                  value={userMsg}
                  onChange={(e) => setUserMsg(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl border border-gray-300 bg-white p-3 text-gray-900 placeholder-gray-400 outline-none
                             focus:border-pink-400 focus:ring-2 focus:ring-pink-200
                             resize-none min-h-[112px] max-h-[40vh] overflow-auto"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={sendToWhatsApp}
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow
                               hover:bg-emerald-600 active:scale-[.98] transition"
                  >
                    Kirim ke WhatsApp
                  </button>
                  <span className="text-xs text-gray-600">
                    Nomor tujuan: <b>081228817085</b>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* MODAL PIN */}
      <AnimatePresence>
        {askPin && (
          <motion.div
            key="pinmodal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 160, damping: 16 }}
              className="w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md shadow-2xl text-white"
            >
              <h3 className="text-xl font-bold text-center">Masukkan PIN</h3>
              <p className="mt-1 text-center text-sm opacity-80">
                Demi kejutan, kado dikunci. Masukkan PIN untuk membukanya.
              </p>

              {/* tombol hint */}
              <div className="mt-2 text-center">
                <button
                  onClick={() => setShowHint((s) => !s)}
                  className="text-xs font-medium text-pink-200 underline underline-offset-4 hover:text-pink-100 transition"
                >
                  {showHint ? 'Sembunyikan petunjuk' : 'Lihat petunjuk'}
                </button>
                <AnimatePresence>
                  {showHint && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="mt-2 text-xs text-pink-100/90"
                    >
                      {PIN_HINT}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* indikator dot */}
              <div className="mt-4 flex items-center justify-center gap-3">
                {Array.from({ length: PIN_CODE.length }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-3 w-3 rounded-full transition ${
                      i < pin.length ? 'bg-pink-400' : 'bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <input
                ref={inputRef}
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                value={pin}
                onChange={(e) =>
                  setPin(e.target.value.replace(/\D/g, '').slice(0, PIN_CODE.length))
                }
                className="sr-only"
                aria-hidden
              />

              {/* keypad pink */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                {['1','2','3','4','5','6','7','8','9'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setPin((p) => (p + d).slice(0, PIN_CODE.length))}
                    className="rounded-xl bg-pink-500/90 px-4 py-3 text-xl font-bold text-white shadow hover:bg-pink-500 active:scale-[.98] transition"
                  >
                    {d}
                  </button>
                ))}
                <button
                  onClick={() => setPin('')}
                  className="rounded-xl bg-pink-400/70 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-pink-400 active:scale-[.98] transition"
                >
                  Clear
                </button>
                <button
                  onClick={() => setPin((p) => (p + '0').slice(0, PIN_CODE.length))}
                  className="rounded-xl bg-pink-500/90 px-4 py-3 text-xl font-bold text-white shadow hover:bg-pink-500 active:scale-[.98] transition"
                >
                  0
                </button>
                <button
                  onClick={() => setPin((p) => p.slice(0, -1))}
                  className="rounded-xl bg-pink-400/70 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-pink-400 active:scale-[.98] transition"
                >
                  ⌫
                </button>
              </div>

              {/* error live region */}
              <p className="mt-3 text-center text-sm text-red-300" aria-live="assertive">
                {pinError}
              </p>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setAskPin(false)}
                  className="flex-1 rounded-xl border border-white/25 px-4 py-2 text-sm hover:bg-white/10 transition"
                >
                  Batal
                </button>
                <button
                  onClick={verifyPin}
                  disabled={pin.length !== PIN_CODE.length}
                  className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow active:scale-[.98] transition
                    ${
                      pin.length === PIN_CODE.length
                        ? 'bg-pink-600 hover:bg-pink-700'
                        : 'bg-pink-600/50 cursor-not-allowed'
                    }`}
                >
                  Buka
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
