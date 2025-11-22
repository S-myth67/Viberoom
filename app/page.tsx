'use client'

import { useEffect, useState } from 'react'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Games from '@/components/Games'
import Social from '@/components/Social'
import CTA from '@/components/CTA'
import ShaderBackground from '@/components/ShaderBackground'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden">
      <ShaderBackground />
      <div className="relative z-10">
        <Hero />
        <Features />
        <Games />
        <Social />
        <CTA />
      </div>
    </main>
  )
}

