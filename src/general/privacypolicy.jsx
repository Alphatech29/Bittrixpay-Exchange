import LegalLayout from '../components/site/LegalLayout'
import { ContactDetails, List, P, Sub } from '../components/site/LegalBits'

// A small table of purpose, data and lawful basis that stacks into cards on phones
function Basis({ rows }) {
  return (
    <div className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line">
      {rows.map((row) => (
        <div key={row.purpose} className="grid gap-1 bg-panel p-4 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
          <p className="font-semibold text-content">{row.purpose}</p>
          <div>
            <p className="leading-relaxed">{row.data}</p>
            <p className="mt-1.5 text-[13px] text-primary dark:text-accent">Lawful basis: {row.basis}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

const SECTIONS = [
  {
    id: 'who-we-are',
    title: <>Who we are</>,
    body: (
      <>
        <P>
          Bittrixpay (&quot;Bittrixpay&quot;, &quot;we&quot;, &quot;us&quot;) runs a mobile app and this website that let you sell
          gift cards for Naira, deposit crypto and convert it to Naira, and withdraw the proceeds to your own bank account. You
          can also use your available balance to buy eSIMs, virtual numbers, digital accounts, airtime, data and electricity, and
          earn through our referral and ambassador programmes. Bittrixpay is not a bank and not a mobile money wallet.
        </P>
        <P>
          We are the data controller for the personal data described in this policy. This means we decide why and how it is
          used. This policy is written to meet the Nigeria Data Protection Act 2023 (the &quot;NDPA&quot;), the regulations and
          directives issued under it by the Nigeria Data Protection Commission (the &quot;NDPC&quot;), and the right to privacy
          protected by section 37 of the Constitution of the Federal Republic of Nigeria 1999.
        </P>
        <P>
          Please read it together with our Terms of Service and Cookie Policy. If you do not agree with it, please do not create
          an account or use the app.
        </P>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: <>Information we collect</>,
    body: (
      <>
        <Sub>Information you give us</Sub>
        <List
          items={[
            'Account details: your email address, phone number, username, country, password, and an optional referral or promo code. We also keep a profile picture if you add one.',
            'Security credentials: a login PIN and a separate transaction PIN. Passwords and PINs are stored only in one-way hashed form, so our staff cannot read them.',
            'Identity verification details (KYC): your full name, date of birth, gender, residential address and country, a selfie, a photo of a government-issued identity document and its type, and a proof of address document and its type.',
            'Payment details: bank name, account number and account name for the bank accounts you save for withdrawals.',
            'Gift card details: the brand, country, card type, value and quantity of each card you sell, the codes of e-code cards, and the photos you upload of physical cards and receipts.',
            'Messages you send us: support requests and anything you attach to them.',
          ]}
        />

        <Sub>Information created when you use the service</Sub>
        <List
          items={[
            'Transaction records: gift card sales and their review outcome, crypto deposits and conversions, withdrawals, airtime, data and electricity purchases, eSIM orders and top ups, virtual number orders and digital account purchases, with amounts, rates, references, timestamps and status.',
            'Balance information: your Naira balance and ledger, and the blockchain deposit addresses generated for you.',
            'Referral and ambassador information: your referral code, who referred you, the ambassador promo code you signed up with, and the rewards earned or paid. If you are an ambassador, your promo code, the customers who joined with it and your earnings.',
            'Account activity logs: sign-ins, password and PIN changes, verification outcomes and similar security events.',
          ]}
        />

        <Sub>Information collected from your device</Sub>
        <List
          items={[
            'Session and device data: device name and model, platform and app version, operating system, IP address, an approximate location derived from your IP address, and the time of each sign-in. We use this to show you your active sessions and to detect suspicious access.',
            'A push notification token, so we can deliver notifications to your device, and a record of whether a notification was opened.',
            'Crash and connectivity information needed to keep the app reliable.',
          ]}
        />

        <Sub>Information from other sources</Sub>
        <P>
          We receive payment confirmations from our payment partners, blockchain network confirmations for your crypto
          deposits, and order status updates from our service partners.
        </P>

        <Sub>What we do not collect</Sub>
        <List
          items={[
            'Your biometrics. If you turn on fingerprint or face unlock, the matching is done by your phone. We never receive or store your fingerprint or face data.',
            'Your contacts, your precise GPS location, your microphone, or the contents of your messages on other apps.',
            'We do not use third-party advertising trackers in the app, and we do not sell your personal data.',
          ]}
        />
        <P>
          The app asks for permission to use your camera (for your verification selfie) and your photo library (for your profile
          picture and verification documents). You can decline in your phone settings, but you may then be unable to complete
          verification.
        </P>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    title: <>How we use it and why</>,
    body: (
      <>
        <P>
          The NDPA allows us to use personal data only where we have a lawful basis. These are the main ways we use your data and
          the basis we rely on for each.
        </P>
        <Basis
          rows={[
            {
              purpose: 'Create and run your account',
              data: 'Email, phone, username, password, PINs, country, session data.',
              basis: 'performance of our contract with you.',
            },
            {
              purpose: 'Process your transactions',
              data: 'Transaction, balance, bank account and supplier data.',
              basis: 'performance of our contract with you.',
            },
            {
              purpose: 'Review the gift cards you sell',
              data: 'Card brand, country, type, value, codes and photos, and your transaction history.',
              basis: 'performance of our contract with you, and our legitimate interest in preventing fraud.',
            },
            {
              purpose: 'Verify your identity and prevent money laundering and fraud',
              data: 'KYC details and documents, transaction records, device and session data.',
              basis: 'compliance with a legal obligation, and our legitimate interest in preventing fraud.',
            },
            {
              purpose: 'Keep the service secure',
              data: 'Activity logs, IP address, device data, failed sign-in attempts.',
              basis: 'our legitimate interests in protecting you, us and the platform.',
            },
            {
              purpose: 'Send service notifications',
              data: 'Push token, email, transaction and security events.',
              basis: 'performance of our contract with you.',
            },
            {
              purpose: 'Send promotions and product news',
              data: 'Push token, email address.',
              basis: 'your consent, which you can withdraw at any time.',
            },
            {
              purpose: 'Provide support and handle disputes',
              data: 'Messages, transaction records, account data.',
              basis: 'performance of our contract, and our legitimate interests.',
            },
            {
              purpose: 'Pay referral and ambassador rewards',
              data: 'Referral and ambassador records, promo codes, earnings, withdrawal bank details.',
              basis: 'performance of our contract with you.',
            },
            {
              purpose: 'Comply with the law and respond to lawful requests',
              data: 'Any data the law requires us to keep or disclose.',
              basis: 'compliance with a legal obligation.',
            },
          ]}
        />
        <P>
          Where we rely on your consent, you can withdraw it at any time. Withdrawing consent does not affect processing that
          happened before you withdrew it.
        </P>
        <P>
          We do not make decisions about you that have legal or similarly significant effects based only on automated
          processing. Identity verification submissions are reviewed by our team. Some security measures are automatic, for
          example temporarily locking your account or PIN after repeated failed attempts, and you can contact us if you believe
          one was applied wrongly.
        </P>
      </>
    ),
  },
  {
    id: 'identity-verification',
    title: <>Identity verification</>,
    body: (
      <>
        <P>
          Higher transaction limits require identity verification in two stages. The first stage collects your name, date of birth,
          gender, address, a selfie and a proof of address. The second stage collects a government-issued identity document, a
          selfie and a proof of address.
        </P>
        <P>
          A photo of your face and your identity documents are sensitive personal data. We collect them only to verify who you
          are, to meet our anti-money laundering and know-your-customer duties, and to protect you and other users from fraud
          and impersonation. We rely on your explicit consent given when you submit them, and on our legal obligations.
        </P>
        <P>
          Verification files are stored in access-restricted storage, are not publicly accessible, and are viewable only by
          authorised staff who need them to review your submission. We record the outcome of the review and any note explaining
          a rejection. You can submit new documents if a submission is rejected.
        </P>
      </>
    ),
  },
  {
    id: 'sharing',
    title: <>Who we share it with</>,
    body: (
      <>
        <P>We share personal data only as far as needed for the purposes above, and never sell it. Recipients include:</P>
        <List
          items={[
            'Payment, banking and settlement partners that help us process deposits, withdrawals and transfers.',
            'Service fulfilment partners that help us deliver the products and services you order in the app. They receive only what an order needs, such as a destination or account reference.',
            'Gift card partners that help us check and redeem the cards you sell. They receive the card details needed for that, such as the code or card photo, and not your identity documents.',
            'Technology and infrastructure partners that help us host our systems, store files, send email and deliver notifications to your device.',
            'Professional advisers such as auditors and lawyers, under duties of confidentiality.',
            'Regulators, law enforcement and courts, where the law requires or permits it. This can include the NDPC, the Central Bank of Nigeria, the Nigerian Financial Intelligence Unit and the Economic and Financial Crimes Commission.',
            'A buyer or successor, if our business is restructured, merged or sold. We would require them to honour this policy and would tell you of any material change.',
          ]}
        />
        <P>
          Our partners act on our instructions and are bound by written agreements that require them to protect your
          data and use it only for the services they give us.
        </P>
      </>
    ),
  },
  {
    id: 'international-transfers',
    title: <>Transfers outside Nigeria</>,
    body: (
      <>
        <P>
          Some of our partners store or process data outside Nigeria. When we transfer personal data abroad we do so only as the
          NDPA allows: to a country or organisation that provides an adequate level of protection, or with appropriate
          safeguards such as binding contractual terms, or where you have given informed consent, or where the transfer is
          necessary to perform our contract with you.
        </P>
      </>
    ),
  },
  {
    id: 'blockchain',
    title: <>Blockchain transactions</>,
    body: (
      <>
        <P>
          Crypto transactions are recorded on public blockchains that we do not own or control. Wallet addresses and transaction
          details on a blockchain are public and permanent. They cannot be altered or erased by us or anyone else, so the right
          to erasure cannot apply to that on-chain record. We keep our own internal records of your deposits and swaps in line
          with the retention rules below. Crypto deposits are confirmed on chain before they are credited to you.
        </P>
      </>
    ),
  },
  {
    id: 'security',
    title: <>How we protect your data</>,
    body: (
      <>
        <P>We use technical and organisational measures appropriate to the risk, including:</P>
        <List
          items={[
            'Encrypted connections between the app and our servers.',
            'One-way hashing of passwords and PINs, and encryption of wallet key material.',
            'Access-restricted storage for verification documents, with staff access limited by role and recorded.',
            'A separate transaction PIN for withdrawals and swaps, plus session management that lets you see and end your sessions.',
            'Automatic lockouts after repeated failed sign-in or PIN attempts, and monitoring for suspicious activity.',
            'Protection against screenshots and screen recording on sensitive screens in the app.',
          ]}
        />
        <P>
          No system is completely secure, and we cannot guarantee absolute security. You also play a part: keep your password,
          PINs and verification codes private, do not share them with anyone including people who claim to work for us, keep
          your phone and the app up to date, and tell us at once if you think your account has been accessed without your
          permission.
        </P>
        <P>
          If a personal data breach occurs that is likely to put your rights and freedoms at risk, we will notify the NDPC within
          72 hours of becoming aware of it, and we will tell you without undue delay where the risk to you is high.
        </P>
      </>
    ),
  },
  {
    id: 'retention',
    title: <>Retention and account deletion</>,
    body: (
      <>
        <P>
          We keep personal data only for as long as we need it for the purposes in this policy and to meet our legal duties.
        </P>
        <List
          items={[
            'Transaction, crypto, identity and security records are kept while your account is open and after it is deleted, for as long as the law requires (for financial and anti-money laundering records, generally at least five years after our relationship ends) and as needed for investigations, disputes and legal claims.',
            'Verification documents are kept for the same period, then deleted or anonymised.',
            'Email verification codes and unfinished sign-ups are removed shortly after they expire.',
            'In-app notifications are removed automatically after about seven days.',
            'Security logs and session records are kept for as long as needed to investigate fraud and abuse.',
          ]}
        />
        <Sub>Deleting your account</Sub>
        <P>
          You can ask us to delete your account from the Delete Account screen in the app. When you do, your account is closed
          straight away, you are signed out of every session, and the data stored on your device is cleared. Your account can no
          longer be used, and we delete the personal data we no longer need.
        </P>
        <P>
          Deleting your account does not delete your records. We keep your transaction records, including your crypto deposits,
          conversions, gift card sales, withdrawals and balance activity, together with your identity verification records and related security logs.
          We keep them because crypto and financial transactions can be the subject of later investigations, disputes, fraud
          and money laundering enquiries, and claims, and because the law requires us to keep them. Keeping them lets us trace a
          transaction and respond to regulators, law enforcement and courts when asked.
        </P>
        <P>
          Records we keep after your account is deleted are stored securely, are accessible only to authorised staff, are used
          only for these purposes and not for marketing or any new purpose, and are reviewed from time to time. We delete or
          anonymise them once there is no longer a legal or legitimate reason to keep them.
        </P>
        <P>
          Before you delete your account, withdraw any remaining balance. We cannot guarantee that funds can be recovered once
          the account is closed.
        </P>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: <>Your rights</>,
    body: (
      <>
        <P>Under the NDPA you have the right to:</P>
        <List
          items={[
            'be told whether we hold your personal data and get a copy of it (access);',
            'have inaccurate or incomplete data corrected (rectification);',
            'ask us to delete your personal data. We will do so unless we must keep it, for example the transaction and identity records described in the section on retention and account deletion (erasure);',
            'ask us to restrict how we use your data in certain cases;',
            'object to processing based on our legitimate interests, and to direct marketing at any time;',
            'receive the data you gave us in a structured, commonly used, machine-readable form, and ask us to send it to another provider where this is technically possible (portability);',
            'withdraw your consent at any time;',
            'not be subject to a decision based solely on automated processing that significantly affects you, and to ask for human review of one.',
          ]}
        />
        <P>
          To use any of these rights, contact us using the details at the end of this policy. We may ask you to confirm your
          identity first, to protect your account. We aim to respond within one month. If a request is complex we will tell you
          why we need longer, and if we cannot meet it, for example because the law requires us to keep the data, we will explain
          our reasons.
        </P>
        <P>
          You can update many details yourself in the app. You can switch off push notifications in your phone settings, and you
          can opt out of promotional messages without affecting service notifications.
        </P>
      </>
    ),
  },
  {
    id: 'notifications',
    title: <>Notifications and marketing</>,
    body: (
      <>
        <P>
          We send service messages that you need, such as sign-in alerts, transaction confirmations and verification updates. We
          may also send product news and offers, where the law allows and where you have not opted out. To improve our messages we
          record whether a push notification was opened. This is not shared with advertisers.
        </P>
      </>
    ),
  },
  {
    id: 'children',
    title: <>Children</>,
    body: (
      <>
        <P>
          Bittrixpay is for people aged 18 and over. We do not knowingly collect personal data from anyone under 18. If we learn
          that we have, we will delete it and close the account. If you believe a child has given us their data, please tell us
          using the contact details below.
        </P>
      </>
    ),
  },
  {
    id: 'website',
    title: <>This website</>,
    body: (
      <>
        <P>
          The public website does not require an account. It stores your light or dark theme preference on your own device and
          loads the app store links and contact details you see from our servers. Our Cookie Policy explains this in more
          detail. Links to other websites, including app stores and social networks, are covered by their own privacy policies,
          and we are not responsible for them.
        </P>
      </>
    ),
  },
  {
    id: 'changes',
    title: <>Changes to this policy</>,
    body: (
      <>
        <P>
          We may update this policy from time to time, for example when our services or the law change. We will post the new
          version here with a new date, and where a change is significant we will tell you in the app or by email before it takes
          effect. If you keep using the service after a change takes effect, you accept the updated policy, and where the law
          requires your consent we will ask for it again.
        </P>
      </>
    ),
  },
  {
    id: 'contact',
    title: <>Contact and complaints</>,
    body: (
      <>
        <P>
          For questions about this policy, to use your rights, or to report a privacy concern, contact our Data Protection
          Officer:
        </P>
        <ContactDetails title="Bittrixpay, Data Protection Officer" />
        <P>
          We would like the chance to resolve any concern first. You also have the right to complain to the Nigeria Data
          Protection Commission (ndpc.gov.ng) if you believe your data has been handled unlawfully, and you may go to court.
        </P>
      </>
    ),
  },
]

const INTRO = (
  <>
    This policy explains what personal data Bittrixpay collects when you use our mobile app and website, why we collect it, who
    we share it with, how long we keep it, and the rights you have under Nigerian law.
  </>
)

export default function PrivacyPolicy() {
  return <LegalLayout title="Privacy Policy" updated="7 December 2026" intro={INTRO} sections={SECTIONS} />
}
