'use client'

import { motion } from 'framer-motion'
import { Users, Gamepad2, PartyPopper, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 bg-gradient-to-br from-[#0a0631] via-[#431269] to-[#ff3cb9] overflow-hidden">
      {/* Decorative glassy blobs */}
      <div className="absolute -top-24 -left-32 w-[35vw] h-[35vw] bg-pink-400 bg-opacity-30 blur-3xl rounded-full z-0 animate-pulse" />
      <div className="absolute top-0 right-0 w-[25vw] h-[25vw] bg-blue-400 bg-opacity-40 blur-2xl rounded-full z-0 animate-blob" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] h-[30vw] bg-gradient-to-r from-[#5eead4]/40 via-violet-400/40 to-pink-400/30 blur-2xl rounded-2xl z-0 opacity-50 animate-blob2" />

      <div className="relative z-10 max-w-4xl mx-auto text-center mt-8">
        <motion.h1
          className="text-6xl md:text-8xl font-extrabold bg-gradient-to-br from-[#93c5fd] via-fuchsia-400 to-[#fb7185] bg-clip-text text-transparent drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          Viberoom
        </motion.h1>
        <motion.p
          className="mt-5 text-2xl md:text-3xl text-white/80 font-medium max-w-3xl mx-auto backdrop-blur-lg p-4 rounded-xl border border-white/10 shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Meet new friends, play wild games, and vibe together in the ultimate social playground.
        </motion.p>
        <motion.div
          className="flex flex-wrap justify-center gap-6 mt-10 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <button className="flex items-center gap-3 px-10 py-5 text-lg font-bold tracking-wide rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-2xl shadow-pink-400/40 hover:scale-105 transition-transform duration-200 active:scale-95 focus:outline-none focus:ring-4 focus:ring-pink-200">
            Get Started <ArrowRight className="w-6 h-6" />
          </button>
          <button className="px-10 py-5 text-lg font-semibold rounded-full border-2 border-white/20 bg-white/10 text-white hover:bg-white/20 hover:backdrop-blur-md transition-colors">
            Learn More
          </button>
        </motion.div>
        <motion.div
          className="flex flex-wrap justify-center gap-14 md:gap-20 backdrop-blur-xl bg-white/5 border border-white/10 py-8 rounded-2xl shadow-lg max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          {[
            { icon: Users, text: 'Connect Instantly', color: 'from-blue-400 to-sky-400' },
            { icon: Gamepad2, text: 'Fun Social Games', color: 'from-pink-400 to-fuchsia-400' },
            { icon: PartyPopper, text: 'Epic Parties', color: 'from-cyan-400 to-teal-400' },
          ].map((item, index) => (
            <motion.div
              key={item.text}
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 1.1 + index * 0.13 }}
              whileHover={{ scale: 1.12 }}
            >
              <span className={`w-20 h-20 mb-4 flex items-center justify-center rounded-full bg-gradient-to-tr ${item.color} shadow-lg text-white`}>
                <item.icon className="w-9 h-9" />
              </span>
              <span className="text-white font-bold text-xl drop-shadow">{item.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
      {/* Animating CSS keyframes for blobs */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.15) translateY(12px); }
        }
        .animate-blob {
          animation: blob 13s ease-in-out infinite;
        }
        @keyframes blob2 {
          0%, 100% { border-radius: 38% 62% 54% 46% / 37% 48% 52% 63%; }
          20% { border-radius: 56% 44% 64% 36% / 42% 54% 46% 58%; }
          50% { border-radius: 64% 36% 58% 42% / 63% 38% 62% 37%; }
        }
        .animate-blob2 {
          animation: blob2 14s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

