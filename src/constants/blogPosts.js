// Blog content. Each article body is a list of simple blocks the article page renders.

export const BLOG_CATEGORIES = ['Connectivity', 'Crypto', 'Bills', 'Security']

export const BLOG_POSTS = [
  {
    slug: 'how-to-use-an-esim-abroad',
    title: 'How to use an eSIM abroad, step by step',
    excerpt: 'Skip the airport SIM queue. Here is how to check your phone, install an eSIM and stay online from the moment you land.',
    category: 'Connectivity',
    cover: 'rings',
    date: '2026-11-24',
    featured: true,
    body: [
      { type: 'p', text: 'An eSIM is a SIM card built into your phone as software. Instead of swapping a plastic card at a kiosk, you scan a QR code and your phone downloads a data plan. For travellers, that means you can be online before the plane has finished taxiing.' },
      { type: 'h2', text: 'First, check that your phone supports eSIM' },
      { type: 'p', text: 'Most recent iPhones and many Android phones support eSIM. The quickest test is to dial *#06# on your phone. If you see a number labelled EID, your phone has an eSIM chip. Your phone also needs to be network unlocked, because a phone locked to one carrier will not accept another provider’s plan.' },
      { type: 'h2', text: 'Choose the right plan' },
      { type: 'ul', items: ['A local plan covers one country and is usually the simplest choice for a single trip.', 'A regional plan covers several neighbouring countries, which suits a multi-stop journey.', 'A global plan covers many countries with one install, handy if you travel often.'] },
      { type: 'h2', text: 'Install it' },
      { type: 'ol', items: ['Buy the plan in the Bittrixpay app and open the eSIM details.', 'In your phone settings, add a new eSIM and scan the QR code.', 'Label the line something clear, such as Travel data.', 'Choose the new eSIM for mobile data and switch data roaming on for it.'] },
      { type: 'callout', title: 'A tip that saves money', text: 'Keep data roaming switched off for your home SIM. That way your phone only uses the eSIM for data, and you avoid roaming charges from your regular network.' },
      { type: 'h2', text: 'Running low?' },
      { type: 'p', text: 'You do not need to buy a new plan. Open My eSIMs in the app, choose your active eSIM and top it up. Your usage is visible there too, so there are no surprises.' },
    ],
  },
  {
    slug: 'receive-verification-codes-with-a-virtual-number',
    title: 'Receiving verification codes with a virtual number',
    excerpt: 'How a temporary number works, how long you have to use it, and what happens if the code never arrives.',
    category: 'Connectivity',
    cover: 'bars',
    date: '2026-11-18',
    body: [
      { type: 'p', text: 'Many apps and websites ask for a phone number to send a one time code. Sometimes you cannot or would rather not use your own, for example when a service only accepts numbers from a certain country. A virtual number solves that: it is a temporary number that can receive text messages for a short time.' },
      { type: 'h2', text: 'How it works in Bittrixpay' },
      { type: 'ol', items: ['Choose the country the number should be from.', 'Choose the service you want to verify.', 'Buy the number from your Naira wallet.', 'Enter it on the sign-up screen and request the code.', 'Watch the code appear on the number’s screen in the app.'] },
      { type: 'h2', text: 'Mind the clock' },
      { type: 'p', text: 'Each number is active for about 20 minutes, and the details screen shows a live countdown. Request the code as soon as you have entered the number, and copy it the moment it appears.' },
      { type: 'callout', title: 'If nothing arrives', text: 'If no SMS comes before the number expires, or you cancel while waiting, your balance is refunded. You can then get another number and try again.' },
      { type: 'h2', text: 'What a virtual number is not' },
      { type: 'ul', items: ['It is not for calls. It only receives text messages.', 'It is not permanent, so do not use it for an account you need to recover later.', 'It is not a way around a service’s rules. Only verify accounts you are allowed to create.'] },
    ],
  },
  {
    slug: 'deposit-crypto-safely',
    title: 'Depositing crypto safely: networks, minimums and confirmations',
    excerpt: 'Three details decide whether a crypto deposit lands smoothly. Check them before you press send.',
    category: 'Crypto',
    cover: 'grid',
    date: '2026-11-11',
    body: [
      { type: 'p', text: 'Sending crypto is irreversible, so a few seconds of checking before you send are worth more than any support ticket afterwards. Three details matter most: the network, the minimum amount and the confirmations.' },
      { type: 'h2', text: 'Match the network exactly' },
      { type: 'p', text: 'The same coin can exist on several networks. USDT, for example, can move over Ethereum or Tron, and each uses a different address format. The deposit screen shows which network the address belongs to. Send only on that network, because coins sent on the wrong one may not arrive.' },
      { type: 'h2', text: 'Respect the minimum' },
      { type: 'p', text: 'Every coin has a minimum deposit. Amounts below it may not be credited. The app shows the minimum next to the address, so read it before you send. A small test transfer is a sensible habit for a first deposit.' },
      { type: 'h2', text: 'Be patient with confirmations' },
      { type: 'p', text: 'A deposit is credited once the network has confirmed it enough times. Bitcoin needs fewer confirmations than Ethereum based tokens, and the number differs by coin and network. Your deposit shows as pending until it reaches the required count.' },
      { type: 'callout', title: 'Quick checklist', text: 'Right coin, right network, amount above the minimum, address copied in full. If all four are true, you are ready to send.' },
      { type: 'h2', text: 'Fees' },
      { type: 'p', text: 'Network fees apply to blockchain transactions and are paid to the network, not to Bittrixpay. Local bank transfers currently carry no additional Bittrixpay fee.' },
    ],
  },
  {
    slug: 'swap-usdt-to-naira',
    title: 'Swapping USDT to Naira: what to check before you confirm',
    excerpt: 'A swap takes seconds, but a careful look at the amount, the rate and your PIN keeps it painless.',
    category: 'Crypto',
    cover: 'rings',
    date: '2026-11-04',
    body: [
      { type: 'p', text: 'Once your crypto has landed in your wallet, you can swap it to Naira without leaving the app. The flow is quick, but each step is worth a glance.' },
      { type: 'h2', text: 'The swap, step by step' },
      { type: 'ol', items: ['Open Convert from your wallet.', 'Choose the coin you are sending and the amount. Tap MAX to use your full balance.', 'Review the Naira you will receive at the current rate.', 'Confirm with your transaction PIN.'] },
      { type: 'h2', text: 'Check the rate, then act' },
      { type: 'p', text: 'Crypto prices move, so the amount you receive can change between one minute and the next. Review the figure on the confirmation screen rather than relying on an earlier estimate.' },
      { type: 'h2', text: 'After you confirm' },
      { type: 'p', text: 'The funds are credited to your Naira balance the moment the swap confirms. From there you can pay bills, buy an eSIM, or withdraw to your bank account.' },
      { type: 'callout', title: 'Why the PIN is separate', text: 'Your transaction PIN is different from your login PIN or password. It guards withdrawals and swaps, so even someone holding your unlocked phone cannot move money without it.' },
    ],
  },
  {
    slug: 'buy-electricity-tokens-without-the-stress',
    title: 'Buying electricity tokens without the stress',
    excerpt: 'Prepaid or postpaid, which company, what minimum. A short guide to paying for power from your phone.',
    category: 'Bills',
    cover: 'bars',
    date: '2026-10-28',
    body: [
      { type: 'p', text: 'Paying for electricity should take a minute, not an afternoon. The trick is knowing three things before you start: your distribution company, your meter type and your meter number.' },
      { type: 'h2', text: 'Know your distribution company' },
      { type: 'p', text: 'Your electricity bill or your meter will show which company serves you, such as Ikeja Electric, Eko or Abuja. Pick the same one in the app, because a token bought for the wrong company will not work on your meter.' },
      { type: 'h2', text: 'Prepaid or postpaid?' },
      { type: 'ul', items: ['A prepaid meter works like airtime: you buy a token and enter it on the meter.', 'A postpaid meter bills you after use, and your payment settles that bill.'] },
      { type: 'h2', text: 'Enter the meter number carefully' },
      { type: 'p', text: 'Double check every digit before you pay. The app shows quick amounts for convenience, and some companies set their own minimum purchase, which is displayed before you confirm.' },
      { type: 'callout', title: 'After you pay', text: 'For a prepaid meter your token appears on the receipt screen straight away and stays in your transaction history. Enter it on the meter to load your credit.' },
    ],
  },
  {
    slug: 'airtime-or-data-bundle',
    title: 'Airtime or a data bundle? Spending your top up wisely',
    excerpt: 'Both keep you connected, but they are not interchangeable. Here is how to choose.',
    category: 'Bills',
    cover: 'grid',
    date: '2026-10-21',
    body: [
      { type: 'p', text: 'Airtime and data bundles both come out of your wallet, but they do different jobs. Choosing the right one for the way you use your phone avoids wasted money.' },
      { type: 'h2', text: 'When airtime makes sense' },
      { type: 'p', text: 'Airtime is general credit. It covers calls and texts, and can also pay for data at the network’s standard rate. It is the flexible choice when you are not sure what you will need.' },
      { type: 'h2', text: 'When a data bundle is better' },
      { type: 'p', text: 'If you mostly browse, stream or use messaging apps, a bundle is built for that. You pay for a fixed amount of data that lasts for a set period, which is usually better value than spending airtime on data piece by piece.' },
      { type: 'h2', text: 'Top up for someone else' },
      { type: 'p', text: 'You can buy for any number, so topping up a relative or a colleague takes the same few taps as topping up your own line. Enter their number, pick the network and an amount, and confirm.' },
      { type: 'callout', title: 'Keep your receipts', text: 'Every purchase is saved in your history. If a top up ever looks missing, open the transaction to see its status before contacting support.' },
    ],
  },
  {
    slug: 'habits-that-keep-your-wallet-secure',
    title: 'Six habits that keep your wallet secure',
    excerpt: 'Strong tools only help if you use them. These small habits protect your balance every day.',
    category: 'Security',
    cover: 'rings',
    date: '2026-10-14',
    body: [
      { type: 'p', text: 'Bittrixpay protects your wallet with a separate transaction PIN, biometric unlock and secure storage on your device. These habits make that protection stronger.' },
      { type: 'ol', items: ['Keep your transaction PIN private. It is different from your login on purpose, so never share either with anyone, including people who say they work for support.', 'Turn on biometric unlock so a lost phone is much harder to open.', 'Use a strong, unique password for your account and do not reuse it on other sites.', 'Check the network and address before every crypto deposit.', 'Review your history now and then. If you spot something you do not recognise, contact support from the Help Center straight away.', 'Keep your phone’s software up to date, and avoid using the app on a device you do not trust.'] },
      { type: 'callout', title: 'Support will never ask for your PIN', text: 'No genuine member of the Bittrixpay team will ask for your PIN, password or verification codes. If someone does, stop and report it.' },
      { type: 'p', text: 'Verifying your identity also raises your account limits, so it is worth completing when you are ready to move larger amounts.' },
    ],
  },
]

// Whole words in the article body, used to estimate reading time
function wordCount(post) {
  return post.body
    .map((block) => [block.text, block.title, ...(block.items ?? [])].filter(Boolean).join(' '))
    .join(' ')
    .split(/\s+/).length
}

export function readMinutes(post) {
  return Math.max(2, Math.round(wordCount(post) / 200))
}

export function formatPostDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function findPost(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
