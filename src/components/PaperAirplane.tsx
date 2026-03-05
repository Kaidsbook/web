// ============================================================
// PaperAirplane — Scroll-Driven Airplane Animation
// Un avioncito de papel que recorre el Home con estela dorada
// ============================================================

import React, { useRef, useMemo } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import './PaperAirplane.css'

// ---- Path definition: Waypoints (% of scroll => x%, y%) ----
// The airplane follows a curved path that zigzags across sections.
const WAYPOINTS = [
    { scroll: 0.00, x: 5, y: 8 },   // Start: top-left
    { scroll: 0.08, x: 30, y: 15 },   // Drift right
    { scroll: 0.15, x: 70, y: 12 },   // Far right, still high
    { scroll: 0.22, x: 85, y: 25 },   // Descend right side
    { scroll: 0.30, x: 60, y: 35 },   // Curve back left
    { scroll: 0.38, x: 25, y: 30 },   // Mid-left
    { scroll: 0.45, x: 10, y: 45 },   // Left edge, mid page
    { scroll: 0.52, x: 35, y: 55 },   // Rise to center
    { scroll: 0.60, x: 75, y: 50 },   // Sweep right (carousel area)
    { scroll: 0.68, x: 90, y: 60 },   // Far right
    { scroll: 0.75, x: 55, y: 70 },   // Back center
    { scroll: 0.82, x: 20, y: 75 },   // Left lower
    { scroll: 0.90, x: 50, y: 85 },   // Center bottom
    { scroll: 1.00, x: 95, y: 95 },   // Exit bottom-right
]

// ---- Calculate angle between two points ----
function angleBetween(
    x1: number, y1: number,
    x2: number, y2: number
): number {
    return Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI)
}

// ---- Interpolate between waypoints for a given scroll progress ----
function interpolateWaypoints(
    progress: number,
    waypoints: typeof WAYPOINTS
): { x: number; y: number; angle: number } {
    // Clamp progress
    const p = Math.max(0, Math.min(1, progress))

    // Find surrounding waypoints
    let i = 0
    for (i = 0; i < waypoints.length - 1; i++) {
        if (p >= waypoints[i].scroll && p <= waypoints[i + 1].scroll) break
    }
    if (i >= waypoints.length - 1) i = waypoints.length - 2

    const w0 = waypoints[i]
    const w1 = waypoints[i + 1]

    // Normalized progress within this segment
    const segLen = w1.scroll - w0.scroll
    const t = segLen > 0 ? (p - w0.scroll) / segLen : 0

    // Smooth cubic interpolation
    const smooth = t * t * (3 - 2 * t) // smoothstep

    const x = w0.x + (w1.x - w0.x) * smooth
    const y = w0.y + (w1.y - w0.y) * smooth
    const angle = angleBetween(w0.x, w0.y, w1.x, w1.y)

    return { x, y, angle }
}

// ---- The Airplane SVG ----
const AirplaneSVG: React.FC = () => (
    <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
    >
        {/* Paper airplane shape */}
        <path
            d="M2 20L38 4L24 20L38 36L2 20Z"
            fill="white"
            fillOpacity="0.9"
            stroke="#d4a843"
            strokeWidth="1.5"
            strokeLinejoin="round"
        />
        {/* Fold line */}
        <path
            d="M2 20L24 20"
            stroke="rgba(212, 168, 67, 0.5)"
            strokeWidth="1"
        />
        {/* Inner fold detail */}
        <path
            d="M24 20L38 4"
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="0.8"
        />
    </svg>
)

// ---- Trail particle ----
const TRAIL_COUNT = 7

const TrailParticle: React.FC<{
    x: number
    y: number
    delay: number
    size: number
}> = ({ x, y, delay, size }) => (
    <motion.div
        className="airplane-trail-particle"
        style={{
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
        }}
        animate={{
            opacity: [0.8, 0.3, 0],
            scale: [1, 1.5, 0.5],
        }}
        transition={{
            duration: 1.2,
            delay,
            repeat: Infinity,
            ease: 'easeOut',
        }}
    />
)


// ---- Main component ----
const PaperAirplane: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null)

    // Track scroll progress of the entire page
    const { scrollYProgress } = useScroll()

    // Spring for smooth movement
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50,
        damping: 20,
        mass: 0.5,
    })

    // Map scroll progress to x, y, angle
    const scrollInputRange = WAYPOINTS.map(w => w.scroll)
    const xOutputRange = WAYPOINTS.map(w => w.x)
    const yOutputRange = WAYPOINTS.map(w => w.y)

    const xPercent = useTransform(smoothProgress, scrollInputRange, xOutputRange)
    const yPercent = useTransform(smoothProgress, scrollInputRange, yOutputRange)

    // For rotation, compute angle between consecutive waypoints
    const angleOutputRange = WAYPOINTS.map((w, i) => {
        if (i === 0) return angleBetween(w.x, w.y, WAYPOINTS[1].x, WAYPOINTS[1].y)
        return angleBetween(WAYPOINTS[i - 1].x, WAYPOINTS[i - 1].y, w.x, w.y)
    })

    const rotation = useTransform(smoothProgress, scrollInputRange, angleOutputRange)

    // Opacity: fade in at start, visible in middle, fade out at end
    const opacity = useTransform(scrollYProgress, [0, 0.05, 0.9, 1], [0, 1, 1, 0])

    // Trail positions (offset behind the airplane)
    const trailParticles = useMemo(() =>
        Array.from({ length: TRAIL_COUNT }, (_, i) => ({
            id: i,
            delay: i * 0.08,
            size: 6 - i * 0.5,
            offsetX: -(i + 1) * 1.5,
            offsetY: (i % 2 === 0 ? -1 : 1) * (i * 0.3),
        })),
        []
    )

    return (
        <div className="paper-airplane-container" ref={containerRef}>
            {/* The airplane */}
            <motion.div
                className="paper-airplane"
                style={{
                    left: useTransform(xPercent, v => `${v}%`),
                    top: useTransform(yPercent, v => `${v}%`),
                    rotate: rotation,
                    opacity,
                    x: '-50%',
                    y: '-50%',
                }}
            >
                <AirplaneSVG />
            </motion.div>

            {/* Trail particles */}
            {trailParticles.map(tp => (
                <motion.div
                    key={tp.id}
                    className="airplane-trail-particle"
                    style={{
                        left: useTransform(xPercent, v => `${v + tp.offsetX}%`),
                        top: useTransform(yPercent, v => `${v + tp.offsetY}%`),
                        width: tp.size,
                        height: tp.size,
                        opacity: useTransform(opacity, v => v * (1 - tp.id * 0.12)),
                        x: '-50%',
                        y: '-50%',
                    }}
                />
            ))}
        </div>
    )
}

export default PaperAirplane
