import LogoWall from '../components/site/LogoWall'
import ServicePage from '../components/site/ServicePage'
import TelecomVisual from '../components/site/visuals/TelecomVisual'
import { NETWORK_LOGOS } from '../constants/site'

const hero = {
  title: 'Airtime and data,',
  accent: 'on every network.',
  intro:
    'Top up airtime or buy a data bundle for yourself or anyone else, on MTN, Airtel, Glo and 9mobile. Pay from your wallet and get a receipt every time.',
  facts: [
    { value: '4', label: 'Networks: MTN, Airtel, Glo, 9mobile' },
    { value: 'Any number', label: 'For you or someone else' },
    { value: 'Receipt', label: 'Saved for every purchase' },
  ],
}

const benefits = [
  { title: 'All four networks', text: 'MTN, Airtel, Glo and 9mobile are all in one place, with no switching between apps.' },
  { title: 'Quick amounts', text: 'Tap a preset amount, or type your own, and buy in a couple of taps.' },
  { title: 'For anyone', text: 'Enter any phone number to top up a friend, a relative or a staff member.' },
  { title: 'A receipt every time', text: 'Each purchase is saved in your history with a receipt you can open later.' },
]

const steps = [
  { title: 'Pick a network', text: 'Choose MTN, Airtel, Glo or 9mobile, then airtime or data.' },
  { title: 'Enter number and amount', text: 'Add the recipient\u2019s number and choose an amount or a data bundle.' },
  { title: 'Confirm and done', text: 'Pay from your wallet. The airtime or data is delivered and a receipt is saved.' },
]

const faqs = [
  { q: 'Which networks are supported?', a: 'MTN, Airtel, Glo and 9mobile, for both airtime and data bundles.' },
  { q: 'Can I buy for another person?', a: 'Yes. Enter any phone number as the recipient.' },
  { q: 'How do I pay?', a: 'From your Naira wallet. Fund it by bank transfer or by swapping crypto to Naira.' },
  { q: 'Where can I see my receipt?', a: 'Every purchase is saved in your history. Open it to view the receipt.' },
  { q: 'What if the top up does not arrive?', a: 'Open the transaction in your history to check its status, and contact support from the Help Center if you need a hand.' },
]

export default function AirtimeData() {
  return (
    <ServicePage
      serviceKey="airtime-data"
      hero={hero}
      Visual={TelecomVisual}
      benefitsHeading={{ title: 'Stay topped up,', accent: 'never stuck.' }}
      benefits={benefits}
      extra={
        <LogoWall
          eyebrow="Supported networks"
          title="The networks"
          accent="you already use."
          text="Airtime and data for every major Nigerian network."
          items={NETWORK_LOGOS}
          columns="grid-cols-2 sm:grid-cols-4"
        />
      }
      steps={steps}
      faqs={faqs}
    />
  )
}
