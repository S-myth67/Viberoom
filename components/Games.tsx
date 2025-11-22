'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Play, Users, Trophy } from 'lucide-react'

const games = [
  {
    title: 'Battle Royale',
    players: '100+',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
    description: 'Epic multiplayer battles',
  },
  {
    title: 'Party Games',
    players: '4-16',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
    description: 'Fun mini-games with friends',
  },
  {
    title: 'Virtual Events',
    players: 'Unlimited',
    image: 'https://images.unsplash.com/photo-1535350356005-fd52b3b524fb?w=800&h=600&fit=crop',
    description: 'Join amazing virtual parties',
  },
]

export default function Games() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Play Together
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover amazing games and activities to enjoy with your new friends
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <motion.div
              key={game.title}
              className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                >
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border-2 border-white/30">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                </motion.div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-white">{game.title}</h3>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Trophy className="w-5 h-5" />
                    <span className="text-sm font-semibold">Popular</span>
                  </div>
                </div>
                <p className="text-gray-400 mb-4">{game.description}</p>
                <div className="flex items-center gap-2 text-blue-400">
                  <Users className="w-5 h-5" />
                  <span className="text-sm font-medium">{game.players} Players</span>
                </div>
              </div>

              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold">
                Live
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

