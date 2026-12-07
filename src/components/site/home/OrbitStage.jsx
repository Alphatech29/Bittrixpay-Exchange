import dashboardImage from '../../../assets/mockups/dashboard.webp'
import { GIFT_CARD_BRANDS } from '../../../constants/giftCards'
import { COIN_LOGOS, DISCO_LOGOS, FLAGS, NETWORK_LOGOS } from '../../../constants/site'

const brand = (key) => GIFT_CARD_BRANDS.find((item) => item.key === key)

const INNER = [
  { ...COIN_LOGOS[0], round: true },
  { ...NETWORK_LOGOS[0] },
  { ...COIN_LOGOS[2], round: true },
  { ...brand('amazon') },
  { ...COIN_LOGOS[1], round: true },
  { ...NETWORK_LOGOS[1] },
]

const OUTER = [
  { ...FLAGS[0], round: true, cover: true },
  { ...brand('apple') },
  { ...COIN_LOGOS[5], round: true },
  { ...DISCO_LOGOS[6] },
  { ...FLAGS[1], round: true, cover: true },
  { ...brand('steam') },
  { ...COIN_LOGOS[4], round: true },
  { ...brand('googleplay') },
  { ...FLAGS[6], round: true, cover: true },
  { ...NETWORK_LOGOS[2] },
]

const NOTES = [
  { title: 'USDT deposit confirmed', text: 'Credited to your wallet', className: 'top-[18%] left-0 sm:left-[4%] lg:left-[10%]', delay: '0s' },
  { title: 'Gift card approved', text: 'Naira added to your balance', className: 'top-[44%] right-0 sm:right-[4%] lg:right-[9%]', delay: '1.6s' },
  { title: 'Withdrawal sent', text: 'Paid to your bank account', className: 'top-[70%] left-[2%] lg:left-[14%]', delay: '3.2s' },
]

// A ring that turns slowly, carrying logo badges that stay upright as it turns
function Ring({ radius, duration, items, reverse = false }) {
  const spin = `${reverse ? 'home-spin-reverse' : 'home-spin'} ${duration}s linear infinite`
  const counter = `${reverse ? 'home-spin' : 'home-spin-reverse'} ${duration}s linear infinite`

  return (
    <div
      className="home-motion absolute top-1/2 left-1/2 rounded-full border border-golden-dream/20"
      style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius, animation: spin }}
    >
      {items.map((item, index) => {
        const angle = (360 / items.length) * index
        return (
          <div
            key={`${item.name}-${index}`}
            className="absolute top-1/2 left-1/2 size-0"
            style={{ transform: `rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)` }}
          >
            <div className="home-motion -translate-x-1/2 -translate-y-1/2" style={{ animation: counter }}>
              <span className={`grid size-11 place-items-center overflow-hidden bg-white shadow-[0_10px_24px_-10px_rgb(0_0_0/0.5)] ring-1 ring-black/5 sm:size-13 ${item.round ? 'rounded-full' : 'rounded-2xl'}`}>
                <img src={item.src} alt="" className={item.cover ? 'size-full object-cover' : 'size-7 object-contain sm:size-8'} />
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// The app screen at the centre of two turning rings of the coins, networks, cards and countries it covers
export default function OrbitStage() {
  return (
    <div className="relative mx-auto h-115 w-full max-w-6xl sm:h-140 lg:h-160">
      <div aria-hidden="true" className="absolute top-[60%] left-1/2 size-0 scale-[0.56] sm:scale-[0.78] lg:scale-100">
        <div className="absolute top-1/2 left-1/2 size-130 -translate-x-1/2 -translate-y-1/2 rounded-full bg-golden-dream/10 blur-3xl" />
        <Ring radius={230} duration={70} items={INNER} />
        <Ring radius={375} duration={110} items={OUTER} reverse />
      </div>

      <div className="absolute inset-x-0 top-0 bottom-0 mx-auto w-62 sm:w-72 lg:w-78 mask-[linear-gradient(to_bottom,black_72%,transparent)]">
        <img
          src={dashboardImage}
          alt="The Bittrixpay home screen with balance, quick actions and recent activity"
          width="800"
          height="1727"
          fetchPriority="high"
          className="w-full drop-shadow-[0_50px_70px_rgb(0_0_0/0.55)]"
        />
      </div>

      {NOTES.map((note) => (
        <div
          key={note.title}
          aria-hidden="true"
          className={`absolute z-10 hidden w-52 rounded-2xl bg-concrete/10 p-3 ring-1 ring-concrete/15 backdrop-blur-md motion-safe:animate-float md:block ${note.className}`}
          style={{ animationDelay: note.delay }}
        >
          <p className="flex items-center gap-2 text-[12px] font-semibold text-concrete">
            <span className="size-1.5 shrink-0 rounded-full bg-golden-dream" />
            {note.title}
          </p>
          <p className="mt-1 pl-3.5 text-[11.5px] text-concrete/60">{note.text}</p>
        </div>
      ))}
    </div>
  )
}
