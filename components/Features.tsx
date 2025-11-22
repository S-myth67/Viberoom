'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Video, Shield, Zap, Globe, Heart } from 'lucide-react'

const features = [
  {
    icon: MessageCircle,
    title: 'Real-time Chat',
    description: 'Connect instantly with strangers through seamless messaging',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Video,
    title: 'Video Calls',
    description: 'See and interact with new friends face-to-face',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'Your privacy and safety are our top priorities',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Ultra-low latency for smooth gaming and chatting',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Globe,
    title: 'Global Community',
    description: 'Meet people from all around the world',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Heart,
    title: 'Build Friendships',
    description: 'Create lasting connections and meaningful relationships',
    color: 'from-pink-500 to-rose-500',
  },
]

export default function Features() {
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
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Amazing Features
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to connect, play, and have fun with strangers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity -z-10`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

