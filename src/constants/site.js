// Shared data for the public website: services, navigation, store links and common FAQs

export const SITE = {
  name: 'Bittrixpay',
  legalName: 'BITTRIX TRADE AND BUSINESS SERVICES LIMITED',
  tagline: 'Gift cards and crypto, paid out in Naira.',
  description: 'Bittrixpay lets you sell gift cards and convert crypto to Naira, then withdraw to your own bank account. You can also use your balance for eSIMs, virtual numbers, digital accounts and everyday bills, and earn through referrals and the ambassador programme.',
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
  { label: 'Ambassador', to: '/ambassador' },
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
      { label: 'Ambassador', to: '/ambassador' },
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
      { label: 'Law enforcement RFIs', to: '/rfi-policy' },
    ],
  },
]

// Paths that belong under the Services menu, used to mark the menu item active
export const SERVICE_PATHS = SERVICES.map((service) => service.to)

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
