import { useMemo } from 'react'

const HEART_PATH =
  'M23.6 0c-3.4 0-6.3 2.7-7.6 5.6C14.7 2.7 11.8 0 8.4 0 3.8 0 0 3.8 0 8.4c0 9.4 9.5 11.9 16 21.2 6.5-9.3 16-11.8 16-21.2C32 3.8 28.2 0 23.6 0z'

function rand(min, max) {
  return Math.random() * (max - min) + min
}

/**
 * Ambient hearts drifting up the page. `celebrate` makes them denser,
 * bigger and faster for the finale.
 */
export default function HeartsBackground({ celebrate = false }) {
  const count = celebrate ? 26 : 12

  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = celebrate ? rand(18, 46) : rand(12, 30)
      return {
        id: i,
        left: rand(0, 100),
        size,
        duration: celebrate ? rand(5, 9) : rand(9, 16),
        delay: rand(0, celebrate ? 4 : 12),
        drift: rand(-26, 26),
        peak: rand(0.45, celebrate ? 0.95 : 0.75),
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, celebrate])

  return (
    <div className="hearts" aria-hidden="true">
      {hearts.map((h) => (
        <svg
          key={h.id}
          className="heart"
          viewBox="0 0 32 29.6"
          width={h.size}
          height={h.size}
          style={{
            left: `${h.left}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            '--drift': `${h.drift}px`,
            '--peak': h.peak,
          }}
        >
          <path d={HEART_PATH} />
        </svg>
      ))}
    </div>
  )
}
