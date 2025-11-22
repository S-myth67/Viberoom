'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { MessageSquare, Heart, Share2 } from 'lucide-react'

const socialPosts = [
  {
    user: 'Alex',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop',
    text: 'Just had an amazing gaming session with new friends! 🎮',
    likes: 234,
    comments: 45,
  },
  {
    user: 'Sarah',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop',
    text: 'Virtual party was incredible! Met so many cool people 🎉',
    likes: 189,
    comments: 32,
  },
  {
    user: 'Mike',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1535350356005-fd52b3b524fb?w=600&h=400&fit=crop',
    text: 'Best platform to make friends online! Highly recommend ✨',
    likes: 312,
    comments: 67,
  },
]

export default function Social() {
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
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">
            Join the Community
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See what our community is sharing and connect with like-minded people
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialPosts.map((post, index) => (
            <motion.div
              key={index}
              className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:border-white/30 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="relative h-48">
                <Image
                  src={post.image}
                  alt={post.text}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={post.avatar}
                      alt={post.user}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{post.user}</h4>
                    <p className="text-sm text-gray-400">2 hours ago</p>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4">{post.text}</p>
                
                <div className="flex items-center gap-6 text-gray-400">
                  <motion.button
                    className="flex items-center gap-2 hover:text-red-400 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Heart className="w-5 h-5" />
                    <span>{post.likes}</span>
                  </motion.button>
                  <motion.button
                    className="flex items-center gap-2 hover:text-blue-400 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>{post.comments}</span>
                  </motion.button>
                  <motion.button
                    className="flex items-center gap-2 hover:text-purple-400 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Share2 className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

