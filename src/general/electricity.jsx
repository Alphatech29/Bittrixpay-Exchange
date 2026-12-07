import LogoWall from '../components/site/LogoWall'
import ServicePage from '../components/site/ServicePage'
import PowerVisual from '../components/site/visuals/PowerVisual'
import { DISCO_LOGOS } from '../constants/site'

const hero = {
  title: 'Pay for power,',
  accent: 'get your token.',
  intro:
    'Pay your electricity bill for prepaid and postpaid meters across the major distribution companies. Your token shows up in the app and is saved in your receipt.',
  facts: [
    { value: '12', label: 'Distribution companies' },
    { value: 'Prepaid', label: 'And postpaid meters' },
    { value: 'Instant', label: 'Token in the app' },
  ],
}

const benefits = [
  { title: 'Prepaid and postpaid', text: 'Choose your meter type and pay the way your meter expects.' },
  { title: 'Major distribution companies', text: 'Pick your company from the list of twelve, from Abuja to Eko to Port Harcourt.' },
  { title: 'Quick amounts', text: 'Tap a preset from \u20A61,000 up to \u20A650,000, or enter your own amount.' },
  { title: 'Token and receipt saved', text: 'Your token appears right away and stays in your history for later.' },
]

const steps = [
  { title: 'Choose your company', text: 'Select your distribution company and whether your meter is prepaid or postpaid.' },
  { title: 'Enter meter and amount', text: 'Add your meter number and an amount. The minimum purchase can vary by company.' },
  { title: 'Get your token', text: 'Pay from your wallet. Your token and receipt appear in the app straight away.' },
]

const faqs = [
  { q: 'Which companies are supported?', a: 'Twelve distribution companies, including AEDC, BEDC, EKEDC, IKEDC, IBEDC, JED, KAEDCO, KEDCO, PHED and YEDC.' },
  { q: 'Prepaid or postpaid?', a: 'Both are supported. Choose the meter type that matches your meter before you pay.' },
  { q: 'Is there a minimum amount?', a: 'The minimum purchase can vary by company and meter type. The app shows it before you pay.' },
  { q: 'Where do I find my token?', a: 'Right after payment on the receipt screen, and later in your transaction history.' },
  { q: 'What if my token does not come through?', a: 'Open the transaction in your history to check its status, and contact support from the Help Center if you need a hand.' },
]

export default function Electricity() {
  return (
    <ServicePage
      serviceKey="electricity"
      hero={hero}
      Visual={PowerVisual}
      benefitsHeading={{ title: 'Keep the lights on,', accent: 'from your phone.' }}
      benefits={benefits}
      extra={
        <LogoWall
          eyebrow="Distribution companies"
          title="Find your company,"
          accent="then pay."
          text="Every distribution company supported in the app."
          items={DISCO_LOGOS}
        />
      }
      steps={steps}
      faqs={faqs}
    />
  )
}
