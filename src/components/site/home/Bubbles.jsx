// Fixed layout so the bubbles look the same on every visit and render
const BUBBLES = [
  { left: 4, size: 46, duration: 19, delay: -2, sway: 30 },
  { left: 11, size: 18, duration: 14, delay: -9, sway: -18 },
  { left: 17, size: 92, duration: 26, delay: -14, sway: 40 },
  { left: 26, size: 24, duration: 16, delay: -5, sway: 22 },
  { left: 33, size: 60, duration: 22, delay: -18, sway: -34 },
  { left: 41, size: 14, duration: 13, delay: -3, sway: 16 },
  { left: 52, size: 34, duration: 18, delay: -11, sway: -26 },
  { left: 60, size: 110, duration: 30, delay: -7, sway: 44 },
  { left: 68, size: 20, duration: 15, delay: -12, sway: -20 },
  { left: 75, size: 52, duration: 21, delay: -1, sway: 28 },
  { left: 83, size: 28, duration: 17, delay: -15, sway: -24 },
  { left: 90, size: 74, duration: 24, delay: -20, sway: 36 },
  { left: 96, size: 16, duration: 14, delay: -6, sway: -14 },
]

// Glass bubbles that rise slowly through a dark section. Purely decorative.
export default function Bubbles({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {BUBBLES.map((bubble, index) => (
        <span
          key={index}
          className="home-motion absolute -bottom-32 rounded-full ring-1 ring-concrete/15 motion-reduce:hidden"
          style={{
            left: `${bubble.left}%`,
            width: bubble.size,
            height: bubble.size,
            '--sway': `${bubble.sway}px`,
            background:
              'radial-gradient(circle at 32% 28%, rgb(255 255 255 / 0.35), rgb(240 213 45 / 0.10) 38%, rgb(242 242 242 / 0.03) 62%, transparent 72%)',
            boxShadow: 'inset -6px -10px 18px rgb(240 213 45 / 0.08), inset 4px 6px 12px rgb(255 255 255 / 0.06)',
            animation: `home-rise ${bubble.duration}s linear ${bubble.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
