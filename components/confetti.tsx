'use client'

import { forwardRef, useImperativeHandle, useState } from 'react'

interface ConfettiPiece {
  id: number
  left: string
  delay: string
  duration: string
  color: string
  size: string
}

const Confetti = forwardRef<{ trigger: () => void }>((_props, ref) => {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([])
  const [nextId, setNextId] = useState(0)

  const colors = ['#FF69B4', '#FF1493', '#FFB6C1', '#FFC0CB', '#DA70D6', '#BA55D3', '#FFD700', '#FFA500']
  const emojis = ['💕', '💖', '💗', '💓', '💞', '🎀', '✨', '🌸']

  useImperativeHandle(ref, () => ({
    trigger: () => {
      const newConfetti: ConfettiPiece[] = Array.from({ length: 50 }).map((_, i) => ({
        id: nextId + i,
        left: Math.random() * 100 + '%',
        delay: Math.random() * 0.5 + 's',
        duration: Math.random() * 2 + 2.5 + 's',
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 20 + 10 + 'px',
      }))

      setConfetti(prev => [...prev, ...newConfetti])
      setNextId(prev => prev + 50)

      // Clean up confetti after animation
      setTimeout(() => {
        setConfetti([])
      }, 5000)
    },
  }))

  return (
    <>
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti fixed pointer-events-none font-bold text-2xl"
          style={{
            left: piece.left,
            top: '-20px',
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            color: piece.color,
            fontSize: piece.size,
          }}
        >
          {emojis[Math.floor(Math.random() * emojis.length)]}
        </div>
      ))}
    </>
  )
})

Confetti.displayName = 'Confetti'

export default Confetti
