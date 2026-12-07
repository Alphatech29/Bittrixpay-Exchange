import DarkPanel from '../components/site/DarkPanel'
import ServicePage from '../components/site/ServicePage'
import NumberVisual from '../components/site/visuals/NumberVisual'

const hero = {
  title: 'Verification codes,',
  accent: 'without the SIM.',
  intro:
    'Get a temporary number in another country, paste it into the sign-up screen, and read the code the moment it lands in the app. Quick, private and paid from your wallet.',
  facts: [
    { value: '20 min', label: 'Window to receive your code' },
    { value: 'Refunded', label: 'If no SMS arrives' },
    { value: 'Naira', label: 'Paid from your wallet' },
  ],
}

const benefits = [
  { title: 'Pick country and service', text: 'Choose where the number is from and which service you need to verify.' },
  { title: 'Codes appear in the app', text: 'The SMS shows up on the number\u2019s screen as soon as it arrives, with a live countdown.' },
  { title: 'Fair if nothing arrives', text: 'If no SMS comes before the number expires, or you cancel, your balance is refunded.' },
  { title: 'Get another in one tap', text: 'Need a fresh number for the same service? Request another straight from the details screen.' },
]

const steps = [
  { title: 'Choose a country', text: 'Search the countries available and pick the one your sign-up expects.' },
  { title: 'Choose the service', text: 'Select the app or website you want to verify, then buy the number.' },
  { title: 'Receive your code', text: 'Enter the number where asked. The verification code appears in Bittrixpay within moments.' },
]

const notes = [
  { title: 'Text messages only', text: 'Virtual numbers receive verification SMS. They are not for making or receiving calls.' },
  { title: 'Temporary by design', text: 'Each number is yours for a short window, so use it straight away and copy the code once it appears.' },
  { title: 'Use it responsibly', text: 'Only verify accounts you are allowed to create, and follow the terms of the service you are signing up for.' },
]

const faqs = [
  { q: 'How long does a number last?', a: 'Each number is active for about 20 minutes. The details screen shows a live countdown.' },
  { q: 'What if the code never arrives?', a: 'If no SMS arrives before the number expires, your balance is refunded. You can also cancel an order while you are still waiting.' },
  { q: 'Can I get a number from another country?', a: 'Yes. Search the country list in the app and pick the one that matches the service you are verifying.' },
  { q: 'Can I receive calls on it?', a: 'No. These numbers are for SMS verification only.' },
  { q: 'How do I pay?', a: 'From your Naira wallet. The price is shown before you confirm the purchase.' },
]

export default function VirtualNumbers() {
  return (
    <ServicePage
      serviceKey="virtual-numbers"
      hero={hero}
      Visual={NumberVisual}
      benefitsHeading={{ title: 'A number for the moment,', accent: 'not for life.' }}
      benefits={benefits}
      extra={
        <DarkPanel
          eyebrow="Good to know"
          title="Simple by design,"
          accent="honest about limits."
          text="A virtual number does one job well. Here is exactly what to expect."
          points={notes}
        />
      }
      steps={steps}
      faqs={faqs}
    />
  )
}
