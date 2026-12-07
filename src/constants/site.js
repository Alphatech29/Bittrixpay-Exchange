import { GIFT_CARD_BRANDS } from './giftCards'

// Shared data for the public website: services, navigation, store links and common FAQs

export const SITE = {
  name: 'Bittrixpay',
  tagline: 'One wallet for everything you pay for.',
  description: 'Bittrixpay is a secure digital wallet for everyday payments. Buy eSIMs, virtual numbers and digital accounts, swap crypto to Naira, and pay for airtime, data and electricity, all in one trusted app.',
}

export const SERVICES = [
  {
    key: 'esim',
    to: '/esim',
    name: 'eSIM',
    group: 'Connectivity',
    short: 'Data plans for 190+ countries',
    blurb: 'Land in a new country already online. Install a local, regional or global eSIM in seconds.',
  },
  {
    key: 'virtual-numbers',
    to: '/virtual-numbers',
    name: 'Virtual numbers',
    group: 'Connectivity',
    short: 'Receive verification codes by SMS',
    blurb: 'Get a temporary number in another country and receive your verification code in the app.',
  },
  {
    key: 'digital-accounts',
    to: '/digital-accounts',
    name: 'Digital accounts',
    group: 'Digital',
    short: 'Ready accounts, delivered in the app',
    blurb: 'Buy social, messaging, VPN, subscription and AI accounts and open the login details instantly.',
  },
  {
    key: 'crypto',
    to: '/crypto',
    name: 'Crypto deposit and swap',
    group: 'Money',
    short: 'Deposit crypto, swap to Naira',
    blurb: 'Deposit Bitcoin, USDT and more, then swap to Naira and withdraw to your bank account.',
  },
  {
    key: 'gift-cards',
    to: '/gift-cards',
    name: 'Gift cards',
    group: 'Money',
    short: 'Sell gift cards for Naira',
    blurb: 'Check the live rate, submit your Amazon, Apple, Steam or other card, and get Naira once approved.',
  },
  {
    key: 'airtime-data',
    to: '/airtime-data',
    name: 'Airtime and data',
    group: 'Bills',
    short: 'MTN, Airtel, Glo and 9mobile',
    blurb: 'Top up airtime and data bundles for yourself or anyone else, on every major network.',
  },
  {
    key: 'electricity',
    to: '/electricity',
    name: 'Electricity',
    group: 'Bills',
    short: 'Prepaid and postpaid meters',
    blurb: 'Pay your electricity bill for all major distribution companies and get your token instantly.',
  },
]

export const NAV_LINKS = [
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: SERVICES.map((service) => ({ label: service.name, to: service.to })),
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', to: '/privacy-policy' },
      { label: 'Terms of service', to: '/terms-of-service' },
      { label: 'Cookie policy', to: '/cookie-policy' },
    ],
  },
]

// Paths that belong under the Services menu, used to mark the menu item active
export const SERVICE_PATHS = SERVICES.map((service) => service.to)

export const HOME_FAQS = [
  {
    q: 'How do I create an account?',
    a: 'Download the app, tap Sign Up and enter your email, phone number and a password. You then verify your email to activate your account.',
  },
  {
    q: 'Is Bittrixpay available in my country?',
    a: 'Bittrixpay currently supports users in Nigeria for local bank transfers, with crypto features available worldwide.',
  },
  {
    q: 'How do I fund my wallet?',
    a: 'Tap Deposit on your dashboard and choose Crypto, to send to your unique wallet address, or Local, to transfer to your dedicated bank account number.',
  },
  {
    q: 'How long do withdrawals take?',
    a: 'Bank withdrawals are typically processed within a few minutes, but can take up to 24 hours during high volume periods.',
  },
  {
    q: 'Are there fees for deposits or withdrawals?',
    a: 'Crypto network fees apply to blockchain transactions. Local bank transfers currently have no additional Bittrixpay fees.',
  },
  {
    q: 'Which cryptocurrencies are supported?',
    a: 'You can hold and convert BTC, ETH, USDT, USDC, BNB, SOL and TRX from the Wallet tab.',
  },
]

export const NETWORK_LOGOS = [
  { name: 'MTN', src: '/networks/mtn.png' },
  { name: 'Airtel', src: '/networks/airtel.png' },
  { name: 'Glo', src: '/networks/glo.png' },
  { name: '9mobile', src: '/networks/9mobile.png' },
]

export const COIN_LOGOS = [
  { name: 'Bitcoin', symbol: 'BTC', src: '/crypto/btc.png' },
  { name: 'Ethereum', symbol: 'ETH', src: '/crypto/eth.png' },
  { name: 'Tether', symbol: 'USDT', src: '/crypto/usdt.png' },
  { name: 'USD Coin', symbol: 'USDC', src: '/crypto/usdc.png' },
  { name: 'BNB', symbol: 'BNB', src: '/crypto/bnb.png' },
  { name: 'Solana', symbol: 'SOL', src: '/crypto/sol.png' },
  { name: 'Tron', symbol: 'TRX', src: '/crypto/tron.png' },
]

const HOME_GIFT_CARDS = ['amazon', 'apple', 'steam', 'googleplay', 'playstation', 'razer']

export const GIFT_CARD_LOGOS = HOME_GIFT_CARDS.map((key) => GIFT_CARD_BRANDS.find((brand) => brand.key === key))

export const DISCO_LOGOS = [
  { name: 'AEDC', src: '/electricity/aedc.png' },
  { name: 'APLE', src: '/electricity/aple.png' },
  { name: 'BEDC', src: '/electricity/bedc.png' },
  { name: 'EEDC', src: '/electricity/eedc.png' },
  { name: 'EKEDC', src: '/electricity/ekedp.png' },
  { name: 'IBEDC', src: '/electricity/ibedc.png' },
  { name: 'IKEDC', src: '/electricity/ikedc.png' },
  { name: 'JED', src: '/electricity/jed.png' },
  { name: 'KAEDCO', src: '/electricity/kaedco.png' },
  { name: 'KEDCO', src: '/electricity/kedco.png' },
  { name: 'PHED', src: '/electricity/phed.png' },
  { name: 'YEDC', src: '/electricity/yedc.png' },
]

export const FLAGS = [
  { name: 'United Kingdom', src: '/flags/gb.svg' },
  { name: 'United States', src: '/flags/us.svg' },
  { name: 'Canada', src: '/flags/ca.svg' },
  { name: 'Germany', src: '/flags/de.svg' },
  { name: 'France', src: '/flags/fr.svg' },
  { name: 'India', src: '/flags/in.svg' },
  { name: 'Indonesia', src: '/flags/id.svg' },
  { name: 'Nigeria', src: '/flags/ng.svg' },
]
