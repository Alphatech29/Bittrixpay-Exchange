import { Link } from 'react-router'
import { SITE } from '../constants/site'
import { LegalEmail, List, Notice, P, Sub } from '../components/site/LegalBits'
import LegalLayout from '../components/site/LegalLayout'
const SECTIONS = [
  {
    id: 'purpose-and-scope',
    title: <>Purpose and scope</>,
    body: (
      <>
        <P>
          This Guidance Note explains how {SITE.legalName}, a company registered in Nigeria
          (&quot;Bittrixpay&quot;, &quot;we&quot;, &quot;us&quot;), receives, verifies and
          responds to requests for information (&quot;RFIs&quot;) about its customers from law enforcement agencies, regulators and
          courts. It is written for authorised officers who need information for a lawful investigation or proceeding, and for
          our customers, who are entitled to know how their information is protected.
        </P>
        <P>
          It applies to every RFI about a Bittrixpay customer, account or transaction, whether the request is for records, for
          the preservation of records, or for the restriction of an account or funds.
        </P>
        <P>
          This Guidance Note describes our practice. It is not legal advice, does not create rights for any person, and does not
          limit any obligation we have under the law. It should be read with our{' '}
          <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/terms-of-service">Terms of Service</Link>.
        </P>
        <Notice title="Customers, please note">
          Bittrixpay will never ask you to pay money, send crypto or share your password, PIN or verification codes in connection
          with a police or court matter. Anyone who does so is not acting for us.
        </Notice>
      </>
    ),
  },
  {
    id: 'about-bittrixpay',
    title: <>About Bittrixpay</>,
    body: (
      <>
        <P>
          Bittrixpay is a digital service that lets customers sell gift cards and convert crypto to Naira, withdraw the proceeds
          to their own Nigerian bank account, and buy digital services such as eSIM data, virtual numbers, digital accounts,
          airtime, data and electricity. Bittrixpay is not a bank and not a mobile money operator.
        </P>
        <P>
          Understanding this helps officers frame requests precisely. We hold records of activity on our own platform. We do not
          hold, and cannot provide, records held by banks, exchanges, card issuers, telecoms operators or other platforms that a
          customer may also use.
        </P>
      </>
    ),
  },
  {
    id: 'principles',
    title: <>Our principles</>,
    body: (
      <>
        <P>We handle every RFI according to the following principles:</P>
        <List
          items={[
            'Legality: we disclose customer information only where there is a valid legal basis under Nigerian law.',
            'Necessity and proportion: we provide only the information that is necessary for the stated purpose, and we may ask for an overbroad request to be narrowed.',
            'Privacy: we respect the right to privacy under section 37 of the Constitution of the Federal Republic of Nigeria 1999 and our duties under the Nigeria Data Protection Act 2023.',
            'Cooperation: we support the prevention, detection and prosecution of crime, including fraud, money laundering, terrorism financing and cybercrime.',
            'Confidentiality: we treat every RFI as confidential and protect the integrity of investigations.',
            'Accountability: every request and every response is recorded and reviewed by our compliance team.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'reporting-obligations',
    title: <>Our reporting obligations</>,
    body: (
      <>
        <P>
          Separately from any request we receive, the law requires us to report certain activity to the authorities. We file
          suspicious transaction reports and any other reports the law requires with the Nigerian Financial Intelligence Unit, on
          our own initiative and within the time the law sets. We do not tell the customer concerned that a report has been made.
        </P>
        <P>
          An agency investigating a matter connected with a report may ask us for supporting records under this Guidance Note.
        </P>
      </>
    ),
  },
  {
    id: 'who-may-submit',
    title: <>Who may submit an RFI</>,
    body: (
      <>
        <P>We accept RFIs from authorised officers of recognised public bodies acting in their official capacity, including:</P>
        <List
          items={[
            'the Nigeria Police Force;',
            'the Economic and Financial Crimes Commission (EFCC);',
            'the Independent Corrupt Practices and Other Related Offences Commission (ICPC);',
            'the Nigerian Financial Intelligence Unit (NFIU);',
            'the Department of State Services (DSS) and other security agencies;',
            'the National Drug Law Enforcement Agency (NDLEA);',
            'regulators with authority over our activities, including the Nigeria Data Protection Commission;',
            'courts and tribunals of competent jurisdiction.',
          ]}
        />
        <P>
          We do not respond to requests from private individuals, lawyers, private investigators or companies, unless they
          present a court order addressed to the company. Victims of fraud should report the matter to a law enforcement agency,
          which can then contact us.
        </P>
      </>
    ),
  },
  {
    id: 'legal-basis',
    title: <>Legal basis required</>,
    body: (
      <>
        <P>
          Each RFI must identify the legal power under which it is made. Depending on the information sought, this may be a
          written request issued under a statutory power, a warrant, a production order or another order of court. Relevant laws
          include:
        </P>
        <List
          items={[
            'the Administration of Criminal Justice Act 2015;',
            'the Economic and Financial Crimes Commission (Establishment) Act 2004;',
            'the Money Laundering (Prevention and Prohibition) Act 2022;',
            'the Terrorism (Prevention and Prohibition) Act 2022;',
            'the Nigerian Financial Intelligence Unit Act 2018;',
            'the Cybercrimes (Prohibition, Prevention, etc.) Act 2015;',
            'the Nigeria Data Protection Act 2023.',
          ]}
        />
        <P>As a general guide, we apply the following standards:</P>
        <Sub>Basic account information</Sub>
        <P>
          Name, username, email address, phone number, date of account creation and account status may be disclosed on a valid
          written request issued under a statutory power.
        </P>
        <Sub>Identity and transaction records</Sub>
        <P>
          Identity verification records, transaction histories, bank account details for withdrawals, crypto deposit addresses and
          transaction hashes, gift card submission records, and session and device records may be disclosed on a valid written
          request under a statutory power that expressly covers such records, or on a court order.
        </P>
        <Sub>Communications and ongoing monitoring</Sub>
        <P>
          The content of messages between a customer and our support team, and any ongoing monitoring of an account, require a
          court order or a power that expressly authorises it.
        </P>
      </>
    ),
  },
  {
    id: 'valid-request',
    title: <>What a valid request must contain</>,
    body: (
      <>
        <Sub>Form of the request</Sub>
        <List
          items={[
            `on the official letterhead of the agency, addressed to ${SITE.legalName}, for the attention of the Legal and Compliance Team, and signed by an authorised officer;`,
            'the full name of the agency, and the name, rank, service number and official contact details of the requesting officer and, where required, the approving senior officer;',
            'the case or reference number, and the legal authority for the request, attaching any court order relied on;',
            'the information required, the date range it covers, and any deadline or reason for urgency;',
            'where the agency asks us not to inform the customer, the legal basis for that instruction.',
          ]}
        />
        <Sub>Details of the matter under investigation</Sub>
        <P>To help us find the right records quickly, please include whatever applies:</P>
        <List
          items={[
            'for the customer: the registered email address, phone number or username, if known;',
            'for crypto: each wallet address and transaction hash (TXID), the coin and network, the amount of each transaction and, for complex cases, the total in crypto and its approximate value in US dollars with a breakdown;',
            'for gift cards: the brand, country, value, date of submission and, where available, the card code or its last digits and the purchase receipt;',
            'for Naira payments: the bank, account number, amount and date of each payment;',
            'a short account of the events, including how the alleged victim was persuaded to make the transaction.',
          ]}
        />
        <Sub>Format</Sub>
        <P>
          Please send all requests and attachments in English. Lists of addresses, hashes and transactions should be sent as a
          Word document or a PDF with selectable text, not as images. We may ask for more information where we need it to confirm
          that a disclosure would be lawful.
        </P>
        <P>
          Requests that are incomplete, unclear or overbroad may be returned for clarification. This is not a refusal to
          cooperate, and we will work with the requesting officer to resolve it quickly.
        </P>
      </>
    ),
  },
  {
    id: 'how-to-submit',
    title: <>How to submit an RFI</>,
    body: (
      <>
        <P>
          Send requests by email to our legal and compliance team at <LegalEmail subject="Law Enforcement Request" />, with
          the subject line &quot;Law Enforcement Request&quot; followed by your case reference. This address is for official
          requests and related correspondence only. Customers should contact us through the Help Center in the app.
        </P>
        <P>
          We do not accept RFIs made by phone call, text message, social media, chat applications or personal email addresses,
          and we do not accept requests made through our customer support chat in the app. Officers who contact us through those
          channels will be asked to submit a formal request.
        </P>
      </>
    ),
  },
  {
    id: 'verification',
    title: <>How we verify requests</>,
    body: (
      <>
        <P>
          Impersonation of law enforcement is a known method of fraud. Before disclosing any information, our compliance team
          verifies each request, which may include confirming the officer&apos;s identity and authority with the agency through
          its publicly listed contact details, and checking the origin of the email or document.
        </P>
        <P>
          We will not disclose information on a request we cannot verify. We may report suspected impersonation to the agency
          concerned.
        </P>
      </>
    ),
  },
  {
    id: 'preservation',
    title: <>Preservation of records</>,
    body: (
      <>
        <P>
          Where an agency needs time to obtain formal legal process, it may ask us to preserve specific records. On receiving a
          verified preservation request, we will preserve the records identified pending a valid request or order, for up to five
          years or for longer where the law requires. We do not disclose preserved records until we receive that request or
          order.
        </P>
        <P>
          Independently of any request, we keep transaction and identity records for at least five years after a customer
          relationship ends, as anti-money laundering law requires and as our Privacy Policy explains.
        </P>
      </>
    ),
  },
  {
    id: 'restriction',
    title: <>Requests to restrict accounts or funds</>,
    body: (
      <>
        <Sub>Temporary hold</Sub>
        <P>
          Where the law allows an agency to direct a temporary hold on an account or transaction without a court order, we will
          apply it on a verified written directive for the period the law permits, normally up to 72 hours.
        </P>
        <Sub>Continued restriction</Sub>
        <P>
          To keep an account or funds restricted beyond that period, the agency must provide a court order. If no order is
          provided by the time the temporary hold expires, we will lift it, unless our Terms of Service independently justify
          keeping a restriction in place, for example where we have our own evidence of fraud.
        </P>
        <Sub>Release of funds</Sub>
        <P>
          A restriction does not by itself transfer funds to any person. We release restricted funds to someone other than the
          account holder only on a court order, or where the account holder agrees in writing. We do not pay funds directly to a
          person who claims to be a victim on the basis of an agency request alone.
        </P>
      </>
    ),
  },
  {
    id: 'emergencies',
    title: <>Emergency requests</>,
    body: (
      <>
        <P>
          Where there is an imminent risk of death or serious physical harm to a person, we may disclose limited information
          without formal legal process, to the extent the law allows. An emergency request must be made by an authorised officer,
          explain the nature of the emergency, and state why the information is needed to prevent the harm.
        </P>
        <P>
          Information disclosed in an emergency is limited to what is needed to address it. The agency must follow up with formal
          legal process within a reasonable time.
        </P>
      </>
    ),
  },
  {
    id: 'foreign-requests',
    title: <>Requests from outside Nigeria</>,
    body: (
      <>
        <P>
          Foreign law enforcement agencies must route their requests through an established Nigerian authority, on the basis of
          the Mutual Legal Assistance in Criminal Matters Act 2019, the Administration of Criminal Justice Act 2015, a mutual legal
          assistance treaty or another applicable international convention. Requests can be routed through:
        </P>
        <List
          items={[
            'the Office of the Attorney General of the Federation;',
            'the Nigerian Financial Intelligence Unit;',
            'the INTERPOL National Central Bureau in Abuja;',
            'the relevant departments of the Nigeria Police Force;',
            'the Economic and Financial Crimes Commission;',
            'another recognised Nigerian law enforcement agency with authority over the matter.',
          ]}
        />
        <P>
          Requests sent to us directly by a foreign agency, rather than through one of these routes, will not be processed,
          except for emergency requests as described above. This protects due process and the rights of the people concerned.
        </P>
      </>
    ),
  },
  {
    id: 'customer-notice',
    title: <>Confidentiality and tipping off</>,
    body: (
      <>
        <P>
          It is an offence to warn a person that a suspicious transaction report has been made about them or that they are under
          investigation. We will never do so, and we will not take any step that could prejudice an investigation.
        </P>
        <List
          items={[
            'We do not tell a customer that their information has been requested or disclosed in connection with a criminal investigation.',
            'Where we restrict an account at an agency\'s direction, we tell the customer only that the account is restricted and that they may contact support. We say that the restriction follows an agency directive only with the agency\'s approval, or where a court order requires it.',
            'For requests that are not connected with a criminal investigation, such as a civil court order, we may inform the customer before disclosure so that they can seek legal advice, unless the order or the law forbids it.',
          ]}
        />
        <P>
          Agencies receiving information from us must use it only for the purpose stated in their request, and must handle it in
          line with the Nigeria Data Protection Act 2023.
        </P>
      </>
    ),
  },
  {
    id: 'third-parties',
    title: <>Protecting third parties</>,
    body: (
      <>
        <P>
          Transactions can affect people who are not our customers, such as the owner of a stolen gift card or a person deceived
          into sending crypto. We work with law enforcement to help trace and, where lawful, restrict the proceeds of crime, and
          we preserve the records needed for victims to seek redress through the proper legal process.
        </P>
        <P>
          We balance this with fairness to our customers. A complaint by a third party is not, on its own, proof of wrongdoing,
          and we act on such complaints only in line with this Guidance Note, our Terms of Service and the law.
        </P>
      </>
    ),
  },
  {
    id: 'our-response',
    title: <>Our response</>,
    body: (
      <>
        <List
          items={[
            'On receiving a request we verify the identity and authority of the requesting officer, and assess the legal validity and scope of the request.',
            'We respond to valid and complete requests promptly, typically within three to five business days, unless the law or the request requires a different timeframe. Where we cannot meet a deadline, we will explain why and agree a timeline with the requesting officer.',
            'Records are provided in writing, by secure means, such as a password-protected file with the password sent separately.',
            'Where required for use in proceedings, we provide a certificate in respect of computer-generated records, in line with section 84 of the Evidence Act 2011.',
            'Requests for a Bittrixpay employee to give evidence must be made by summons or subpoena addressed to the company.',
          ]}
        />
        <P>
          We may decline, ask to narrow, or challenge in court a request that is unlawful, defective or disproportionate. We do
          not provide information that we do not hold, and we do not create records that do not exist.
        </P>
        <P>
          Bittrixpay reserves the right to decline any request that is not made in accordance with the process in this Guidance
          Note or that is not supported by a valid legal basis.
        </P>
      </>
    ),
  },
  {
    id: 'data-protection',
    title: <>Data protection and record keeping</>,
    body: (
      <>
        <P>
          We keep a confidential record of every RFI we receive, how it was verified, what was disclosed and why. Records about
          customers are retained as described in our <Link to="/privacy-policy">Privacy Policy</Link>. We may publish aggregate
          statistics about the number and type of requests we receive, without identifying any customer or investigation.
        </P>
      </>
    ),
  },
  {
    id: 'customers',
    title: <>Information for customers</>,
    body: (
      <>
        <List
          items={[
            'If you are the victim of fraud involving Bittrixpay, report it to the police or the EFCC and contact our support team with the transaction details. The agency can then request records from us under this Guidance Note.',
            'If someone claiming to be an officer asks you for money, crypto, gift cards or your account credentials to resolve a matter involving Bittrixpay, do not comply. Report it to us and to the agency concerned.',
            'If your account has been restricted following a law enforcement request, contact support. We will tell you what we can, within the limits of the law.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'changes',
    title: <>Changes to this guidance</>,
    body: (
      <>
        <P>
          We may update this Guidance Note to reflect changes in the law or our practice. The current version is always published
          on this page with the date of the last update.
        </P>
      </>
    ),
  },
]

const INTRO = (
  <>
    How Bittrixpay receives, verifies and responds to requests for customer information from law enforcement agencies,
    regulators and courts, balancing support for lawful investigations with the privacy of our customers and the interests of
    people affected by crime.
  </>
)

export default function RfiPolicy() {
  return (
    <LegalLayout
      title="Guidance Note on Handling Requests for Information (RFIs) from Law Enforcement"
      updated="7 December 2026"
      intro={INTRO}
      sections={SECTIONS}
    />
  )
}
