'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ValentineCard from '@/components/valentine-card'
import confetti from 'canvas-confetti'
import { motion, AnimatePresence } from 'framer-motion'
import CursorTrail from '@/components/cursor-trail'

export default function Page() {
  const [gameState, setGameState] = useState<'start' | 'celebrating'>('start')
  const [hearts, setHearts] = useState<{ id: number; left: string; duration: number; delay: number; char: string }[]>([])

  useEffect(() => {
    const newHearts = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + "%",
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 10,
      char: ['❤️', '💖', '💕', '🌹', '🧸', '🎀', '✨', '🌸'][Math.floor(Math.random() * 8)]
    }))
    setHearts(newHearts)
  }, [])

  const handleYes = () => {
    setGameState('celebrating')

    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff0000', '#ff69b4', '#ff1493', '#ff6347']
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff0000', '#ff69b4', '#ff1493', '#ff6347']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    frame()
  }

  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-pink-100 via-purple-100 to-pink-50 flex items-center justify-center p-4 overflow-hidden relative">
      <CursorTrail />
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 0.8, 0],
              rotate: 360
            }}
            transition={{
              duration: heart.duration,
              repeat: Infinity,
              ease: "linear",
              delay: heart.delay
            }}
            style={{
              left: heart.left,
              position: 'absolute'
            }}
            className="text-pink-300/30 text-4xl font-bold"
          >
            {heart.char}
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' ? (
          <ValentineCard key="card" onYes={handleYes} />
        ) : (
          <motion.div
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg text-center z-10"
          >
            <Card className="border-4 border-rose-400 bg-white/95 backdrop-blur-md shadow-[0_0_60px_rgba(255,100,150,0.6)] rounded-[2rem] p-8">
              <CardContent className="space-y-8 pt-6">
                <div className="flex justify-center rounded-2xl">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="relative w-64 h-64 rounded-2xl border-4 border-dashed border-pink-300 overflow-hidden shadow-md"
                  >
                    {/* OPTION A: If you downloaded the image to public/kiss.gif (RECOMMENDED)
                       src="/kiss.gif"
                       
                       OPTION B: Using a reliable Giphy fallback link (No UI, but different host)
                    */}
                    <img
                      src="/sami-en-dina-sami-dina.gif"
                      alt="Bears Kissing"
                      className="object-contain w-full h-full rounded-2xl"
                    />
                  </motion.div>
                </div>

                <div className="space-y-4">
                  <motion.h1
                    className="text-6xl md:text-7xl font-pacifico text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 pb-2"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    WOHOOO! 🎉
                  </motion.h1>

                  <p className="text-3xl text-rose-500 font-bold font-fredoka">
                    I knew you'd say yes! <br />
                    <span className="text-xl text-slate-500 font-normal">
                      (You didn't really have a choice 😉)
                    </span>
                  </p>
                </div>

                <Button
                  onClick={() => window.location.reload()}
                  className="mt-8 px-10 py-6 bg-rose-500 text-white font-bold rounded-full hover:bg-rose-600 hover:scale-105 transition-all shadow-lg font-fredoka text-xl"
                >
                  Play Again
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}