'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Point {
    x: number
    y: number
    id: number
    emoji: string
}

export default function CursorTrail() {
    const [trail, setTrail] = useState<Point[]>([])

    useEffect(() => {
        let counter = 0
        const emojis = ['❤️', '💖', '💕', '✨', '🌸', '🎀']

        const handleMouseMove = (e: MouseEvent) => {
            const newPoint = {
                x: e.clientX,
                y: e.clientY,
                id: counter++,
                emoji: emojis[Math.floor(Math.random() * emojis.length)]
            }

            setTrail(prev => [...prev.slice(-15), newPoint])

            setTimeout(() => {
                setTrail(prev => prev.filter(p => p.id !== newPoint.id))
            }, 800)
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <div className="pointer-events-none fixed inset-0 z-50">
            <AnimatePresence>
                {trail.map((point) => (
                    <motion.div
                        key={point.id}
                        initial={{ scale: 0.5, opacity: 0.8, x: point.x, y: point.y }}
                        animate={{
                            scale: 0,
                            opacity: 0,
                            y: point.y + 20
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute text-xl pointer-events-none"
                        style={{
                            left: 0,
                            top: 0,
                        }}
                    >
                        {point.emoji}
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}
