'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'

interface ValentineCardProps {
  onYes: () => void
}

export default function ValentineCard({ onYes }: ValentineCardProps) {
  const [noBtnState, setNoBtnState] = useState({ x: 0, y: 0, text: "No 😢", isFixed: false })

  const taunts = [
    "Are you sure?",
    "Really?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
  ]

  const moveNoButton = () => {
    // Get viewport dimensions (with safety padding)
    const padding = 50
    const btnWidth = 250 // Approximate max width
    const btnHeight = 80 // Approximate max height

    // Calculate safe bounds
    // We want the button to stay within:
    // X: [-maxX, maxX] relative to center
    // Y: [-maxY, maxY] relative to center

    // Total available width/height minus button size and padding
    const safeWidth = window.innerWidth - btnWidth - (padding * 2)
    const safeHeight = window.innerHeight - btnHeight - (padding * 2)

    // Half of that is our range from the center
    const maxX = Math.max(0, safeWidth / 2)
    const maxY = Math.max(0, safeHeight / 2)

    // Generate random position within safe bounds
    const x = (Math.random() * 2 - 1) * maxX
    const y = (Math.random() * 2 - 1) * maxY

    const randomTaunt = taunts[Math.floor(Math.random() * taunts.length)]

    setNoBtnState({ x, y, text: randomTaunt })
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        y: [0, -10, 0]
      }}
      transition={{
        duration: 0.5,
        y: {
          duration: 4, // Slowed down from 2
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
      className="w-full max-w-md px-4"
    >
      <Card className="border-4 border-dashed border-pink-300 bg-white/95 backdrop-blur-sm shadow-[0_0_50px_rgba(255,182,193,0.6)] rounded-[2rem]">
        <CardHeader className="pb-2">
          <CardTitle className="text-4xl md:text-5xl text-center font-bold text-rose-500 font-pacifico drop-shadow-sm pt-4">
            Will you be my Valentine? 🌹
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6 p-6">
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl border-4 border-dashed border-pink-300 overflow-hidden shadow-[0_0_20px_rgba(255,192,203,0.5)]">
            <img
              src="/mocha-bear-kiss-bear-kiss.gif"
              alt="Cute bear asking"
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4 w-full justify-center items-center mt-4 h-32 relative">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }} // Slowed down from 1.5
              className="z-10"
            >
              <Button
                onClick={onYes}
                className="px-8 py-6 text-xl bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white rounded-full font-bold font-fredoka shadow-[0_4px_15px_rgba(255,105,180,0.4)] hover:shadow-[0_6px_20px_rgba(255,105,180,0.6)] hover:scale-105 transition-all w-[140px]"
              >
                YES! 💖
              </Button>
            </motion.div>

            <motion.div
              animate={noBtnState.isFixed ? { left: noBtnState.x, top: noBtnState.y } : {}}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onHoverStart={moveNoButton}
              onClick={moveNoButton} // For mobile touch fallback
              style={noBtnState.isFixed ? { position: 'fixed', left: 0, top: 0, zIndex: 50 } : {}}
              className={noBtnState.isFixed ? "fixed" : "absolute md:static"}
            >
              <Button
                variant="outline"
                className="px-8 py-6 text-xl border-2 border-slate-300 text-slate-500 hover:text-slate-600 hover:bg-slate-100 rounded-full font-bold font-fredoka min-w-[140px] whitespace-nowrap"
              >
                {noBtnState.text}
              </Button>
            </motion.div>
          </div>

          <p className="text-sm text-slate-400 italic mt-2 font-fredoka">
            (P.S. The 'No' button is just for decoration 😉)
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}