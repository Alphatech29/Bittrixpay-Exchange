import { Link } from 'react-router'
import { SITE } from '../constants/site'
import { List, Notice, P, Sub } from '../components/site/LegalBits'
import LegalLayout from '../components/site/LegalLayout'

const SECTIONS = [
  {
    id: 'about-these-terms',
    title: <>About these terms</>,
    body: (
      <>
        <P>
          These Terms of Service (the &quot;Terms&quot;) are a legal agreement between you and {SITE.legalName}, a company registered in Nigeria (&quot;Bittrixpay&quot;, &quot;we&quot;, &quot;us&quot;). They govern your use of the Bittrixpay mobile app and website (together, the
          &quot;Service&quot;). By creating an account or using the Service you confirm that you have read and accepted these Terms
          and our Privacy Policy. If you do not accept them, do not use the Service.
        </P>
        <P>
          The Service lets you sell gift cards for Naira, deposit supported cryptocurrencies and convert them to Naira, withdraw
          the proceeds to your own Nigerian bank account, use your available balance to buy eSIM data plans, temporary virtual
          numbers, digital accounts, airtime, data and electricity, and take part in our welcome bonus, referral and
          ambassador programmes.
        </P>
        <Notice title="Important">
          Bittrixpay is not a bank and not a mobile money wallet. Your balance is not a bank deposit or a savings account, does
          not earn interest, and is not insured by the Nigeria Deposit Insurance Corporation or any other deposit protection
          scheme. Crypto assets are volatile and carry risk of loss.
        </Notice>
      </>
    ),
  },
  {
    id: 'our-role',
    title: <>What Bittrixpay is</>,
    body: (
      <>
        <P>
          Bittrixpay is a trading and payments service that sits between you and the value you want to exchange. You bring a
          gift card or crypto, we review or confirm it, pay you its Naira value at the rate shown, and you withdraw that Naira to
          your bank account or spend it on the digital services in the app.
        </P>
        <List
          items={[
            'We do not take deposits, offer savings, pay interest or lend money.',
            'We do not offer investment products, and we do not lend out or invest any balance shown in your account.',
            'Your balance exists only so you can withdraw it or spend it in the app. It is not a place to store money.',
            'We are not a mobile money operator, and your balance cannot be sent to other users as a peer to peer transfer.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'eligibility',
    title: <>Eligibility and your account</>,
    body: (
      <>
        <P>To open and keep an account you must:</P>
        <List
          items={[
            'be at least 18 years old and have the legal capacity to enter a binding contract;',
            'register as an individual, with one account only, using your own real name and your own email address and phone number;',
            'give us information that is true, complete and current, and keep it up to date;',
            'not be barred from using the Service under Nigerian law or the laws of the country where you live, or be subject to sanctions.',
          ]}
        />
        <P>
          You verify your email address with a code we send you. We may refuse, limit or close an account that does not meet these
          conditions. Accounts cannot be sold, lent or transferred.
        </P>
        <Sub>Your credentials</Sub>
        <P>
          You protect your account with a password, a login PIN and a separate transaction PIN, and may add fingerprint or face
          unlock on your phone. You are responsible for keeping these secret and for everything done with them. Never share them,
          including with anyone who says they work for Bittrixpay. We will never ask you for your PIN, password or verification
          codes. Tell us at once if you think someone has gained access.
        </P>
        <P>
          Repeated failed attempts will temporarily lock your sign-in or your transaction PIN to protect your account.
        </P>
      </>
    ),
  },
  {
    id: 'verification-and-limits',
    title: <>Identity verification and limits</>,
    body: (
      <>
        <P>
          We are required to know our customers. To raise your limits you complete identity verification in stages, which can
          include your personal details, a selfie, an identity document and a proof of address. You confirm that every document
          you submit is genuine and belongs to you.
        </P>
        <P>
          Deposit and withdrawal limits depend on your verification level and are shown in the app. We may review, lower or raise
          limits, ask for more information at any time, and reject a submission that we cannot verify. Until you are verified, some
          features and amounts may be unavailable.
        </P>
        <P>How we handle the data you submit is set out in our Privacy Policy.</P>
      </>
    ),
  },
  {
    id: 'balance',
    title: <>Your balance</>,
    body: (
      <>
        <Sub>Naira balance</Sub>
        <P>
          Your Naira balance is the amount recorded in our system as owed to you from an approved gift card sale, a crypto
          conversion, a bank transfer you made to pay for services, a refund or an earned reward. It is there for you to withdraw
          or spend. Our records of your balance and transactions are the authoritative record, unless there is a clear error.
        </P>
        <Sub>Crypto deposits awaiting conversion</Sub>
        <P>
          When your crypto deposit is confirmed, it is credited to your account so that you can convert it to Naira. Until you
          convert it, you have a right to the amount shown, but you do not control the private keys, and we may move and
          consolidate deposited assets within our own operational wallets. We are not a crypto storage or custody service, and
          the value of unconverted crypto can fall. We do not lend out or invest any balance.
        </P>
        <Sub>Mistakes and reversals</Sub>
        <P>
          If money is credited to you by mistake, or a payment is later reversed, recalled or found to be fraudulent, we may
          reverse it and recover it from your balance. If your balance is not enough, you agree to repay the difference.
        </P>
      </>
    ),
  },
  {
    id: 'crypto',
    title: <>Crypto deposits and swaps</>,
    body: (
      <>
        <Notice title="Crypto transactions cannot be undone">
          A crypto transfer is final once it is sent. Check the coin, the network and the address carefully every time.
        </Notice>
        <Sub>Deposits</Sub>
        <List
          items={[
            'You can deposit only the coins and networks the app lists. The app shows the minimum amount and the number of confirmations required for each.',
            'Send only the coin shown, on the network shown, to the address shown. Assets sent on the wrong network, to the wrong address, in an unsupported coin or below the minimum may be lost or not credited, and we are not obliged to recover them.',
            'A deposit is credited once the network has confirmed it enough times. Delays on a blockchain are outside our control.',
            'You must only deposit crypto that you own and that comes from lawful sources.',
          ]}
        />
        <Sub>Swaps to Naira</Sub>
        <P>
          You can swap supported coins to Naira. The Naira amount is shown on the confirmation screen before you approve it and
          is based on the rate at that moment. Rates change often. Once you confirm with your transaction PIN the swap is final.
          Rates include our margin.
        </P>
        <Sub>Market risk</Sub>
        <P>
          The value of crypto can rise and fall sharply. Prices shown on our website are for general information only. We do not
          give investment, tax or legal advice, and nothing in the Service is a recommendation to buy, hold or sell any asset. You
          are responsible for your own decisions and for any taxes that apply to you.
        </P>
      </>
    ),
  },
  {
    id: 'withdrawals',
    title: <>Withdrawals</>,
    body: (
      <>
        <P>
          You can withdraw Naira to a Nigerian bank account that you have saved in the app, up to your limits and subject to any
          minimum amount shown. Each withdrawal needs your transaction PIN.
        </P>
        <List
          items={[
            'Check the bank, account number and account name carefully. You are responsible for the details you enter, and we are not liable for a transfer sent to the account you specified.',
            'Withdrawals are usually completed within minutes but can take up to 24 hours, or longer where checks or bank delays apply.',
            'If a withdrawal fails, the money is returned to your balance.',
            'We may delay, hold or refuse a withdrawal while we carry out security, fraud or compliance checks.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'purchases',
    title: <>Bills, eSIMs, numbers and accounts</>,
    body: (
      <>
        <P>
          You can pay for the following from your available balance. Prices are shown in Naira before you confirm. Some products are
          delivered by our service partners, and delivery depends on them.
        </P>
        <Sub>Airtime, data and electricity</Sub>
        <P>
          Enter the phone number or meter number and the network or distribution company carefully, because a purchase sent to
          the wrong number or meter cannot normally be recovered. Electricity tokens appear in the app and your history after a
          successful payment. Some distribution companies set their own minimum amounts.
        </P>
        <Sub>eSIM data plans</Sub>
        <P>
          eSIMs are data plans, not phone numbers. They need a compatible, network-unlocked phone. Coverage, speed and validity
          depend on the plan and the local network, and we do not guarantee a particular speed or signal. Check your phone and
          the destination before you buy.
        </P>
        <Sub>Virtual numbers</Sub>
        <P>
          A virtual number is temporary, lasts about 20 minutes and is for receiving text messages only. If no message arrives
          before it expires, or you cancel while waiting, your balance is refunded. We cannot guarantee that any particular
          website or service will send a message, or accept the number. You must not use a number for anything unlawful or to
          break another service&apos;s rules.
        </P>
        <Sub>Digital accounts</Sub>
        <P>
          Digital accounts are supplied by third parties and delivered to you as login details in the app. We are not affiliated
          with the platforms they belong to. Those platforms have their own rules, which you must follow, and they can suspend or
          change an account at their discretion. We do not promise continued access after delivery. If your account does not work
          when delivered, contact support promptly with your order details and we will review it. Use accounts lawfully only.
        </P>
        <Sub>If an order is unclear</Sub>
        <P>
          If we cannot immediately confirm the outcome of an order, your money may be held while we check with the supplier.
          It will then be completed, or returned to your balance if the order did not go through. Please check your history
          before buying again.
        </P>
        <Sub>Refunds</Sub>
        <P>
          Where a product is delivered as described, it is not refundable. Where we cannot deliver it, or it is not delivered
          as described because of a fault on our side or the supplier&apos;s, we will refund your balance or replace it. Nothing in
          this section limits any right you have under Nigerian consumer protection law.
        </P>
      </>
    ),
  },
  {
    id: 'gift-cards',
    title: <>Selling gift cards</>,
    body: (
      <>
        <P>
          You can sell supported gift cards at the rates shown in the app. Rates depend on the brand, the country the card was
          issued for and whether it is an e-code or a physical card. By submitting a card you confirm that you own it, that it is
          genuine, valid, unused and lawfully obtained, and that you have provided accurate details, codes and images.
        </P>
        <List
          items={[
            'For an e-code you enter the card codes. For a physical card you upload clear photos of the card and its receipt where asked.',
            'The payout shown before you submit is the card value multiplied by the rate and the number of cards.',
            'Each submission is reviewed by our team and is pending until it is approved or rejected.',
            'If approved, the payout is credited to your balance, ready to withdraw to your bank account or spend in the app.',
            'We may reject a card that is invalid, already used, duplicated, unreadable, or does not match the details given.',
            'Rates can change. The rate that applies is the one shown when you submit.',
            'If a card is later found to be fraudulent or already redeemed, we may reverse the credit, recover it from your balance, close your account and report you to the authorities.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'fees',
    title: <>Prices, rates and fees</>,
    body: (
      <>
        <P>
          The price you pay is shown in the app before you confirm. Product prices and swap rates may include our margin and
          change from time to time. Blockchain network fees apply to crypto transactions and are paid to the network, not to us.
          Bank transfer deposits currently carry no additional Bittrixpay fee. We may introduce or change fees on reasonable
          notice in the app or on our website, and the fee shown when you confirm a transaction applies to that transaction.
        </P>
        <P>
          You are responsible for any charges from your own bank, network or phone provider, and for taxes that apply to you.
        </P>
      </>
    ),
  },
  {
    id: 'welcome-bonus',
    title: <>Welcome bonus</>,
    body: (
      <>
        <P>
          When a promotion is running, a new account may receive a welcome bonus. The amount is the one shown in the app when
          your account is created.
        </P>
        <List
          items={[
            'The bonus is credited to a locked balance. It cannot be withdrawn, spent or transferred while it is locked.',
            'It unlocks and moves to your main balance once your activity reaches the qualifying level shown in the app: either a total in Naira across gift card sales, eSIM purchases and digital account purchases, or a total value in US dollars of confirmed crypto deposits.',
            'Only one welcome bonus is available per person. Opening further accounts to claim it again is prohibited.',
            'Transactions that are cancelled, reversed or found to be fraudulent do not count towards unlocking the bonus.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'referrals',
    title: <>Referral programme</>,
    body: (
      <>
        <Sub>Your referral code</Sub>
        <P>
          Every customer who is not an ambassador receives a personal referral code in the app. You may share it with people who
          are new to Bittrixpay. A new user links to you by entering your code in the sign up form when they create their
          account. A code cannot be added to an account after it has been created, and each account can be linked to only one
          referrer.
        </P>
        <Sub>When you earn</Sub>
        <List
          items={[
            'You earn one referral reward for each person who signs up with your code and then completes a single qualifying transaction.',
            'A qualifying transaction is an approved gift card sale, or a completed eSIM, virtual number or digital account purchase, at or above the qualifying amount in Naira shown in the app, or a confirmed crypto deposit at or above the qualifying value in US dollars shown in the app.',
            'The reward amount is the amount in force on the day your friend creates their account, even if it changes later.',
            'Until your friend qualifies, the referral is shown as pending. A pending referral is not a reward and has no cash value.',
            'Each referred person can earn you a reward only once.',
          ]}
        />
        <Sub>Your referral balance</Sub>
        <P>
          Rewards are credited to your referral balance. You can move any amount from your referral balance to your main balance
          in the app, confirmed with your transaction PIN, and from there withdraw it to your bank account or spend it on
          services. Your referral balance is not a bank deposit and earns no interest.
        </P>
        <Sub>The leaderboard</Sub>
        <P>
          By taking part, you agree that your username, profile picture, number of completed referrals and total referral
          earnings may appear on the referral leaderboard that other customers can see in the app. Your name, email address and
          phone number are not shown.
        </P>
      </>
    ),
  },
  {
    id: 'ambassadors',
    title: <>Ambassador programme</>,
    body: (
      <>
        <Sub>Appointment</Sub>
        <P>
          The ambassador programme is by appointment only. Anyone can apply through the <Link to="/ambassador">ambassador page</Link>,
          but we decide in our discretion whom to appoint and are not required to give reasons. Being appointed does not make you
          our employee, agent, partner or representative, and you may not make promises, sign anything or collect money on our
          behalf.
        </P>
        <Sub>Your promo code</Sub>
        <P>
          Each ambassador receives a unique promo code. A new user links to you by entering it in the sign up form when they
          create their account. We may change your code if it is misleading, offensive, confusing or needed for security.
        </P>
        <Sub>Earnings</Sub>
        <List
          items={[
            'You earn on every successful transaction made by people who signed up with your code, for as long as your ambassador account is active.',
            'For an approved gift card sale or a confirmed crypto deposit, you earn a fixed Naira amount per transaction.',
            'For a delivered eSIM, a virtual number that receives its code, or a completed digital account order, you earn a percentage of the net profit we make on that order.',
            'The current amounts and percentages are set by us and shown to you. A change applies to transactions completed after it takes effect.',
            'Your own transactions never earn, and each transaction can pay only one earning.',
          ]}
        />
        <Sub>Ambassador balance and payouts</Sub>
        <P>
          Earnings are credited to a separate ambassador balance. You can request a payout to a bank account saved in your own
          name, confirmed with your transaction PIN, subject to the rules shown in the app at the time:
        </P>
        <List
          items={[
            'payouts can be requested only on the payout days we set, and no more than once a day;',
            'each request must meet the minimum payout amount;',
            'you must have brought in the minimum number of new sign ups with your code in the current calendar month;',
            'every request is reviewed before it is paid. If a request is declined, the amount returns to your ambassador balance.',
          ]}
        />
        <Sub>What ambassadors must not do</Sub>
        <P>
          Ambassadors earn only through the ambassador programme. You cannot use the referral programme or a referral balance while
          you are an ambassador. You must describe Bittrixpay accurately and must not:
        </P>
        <List
          items={[
            'call Bittrixpay a bank, a mobile money wallet, a savings plan or an investment, or promise returns, rates or payout times the app does not show;',
            'use our name, logo or brand in paid advertising, domain names, social media handles or materials that suggest you are Bittrixpay, without our written permission;',
            'offer cash, gifts or other incentives to people for signing up, unless we have agreed it in writing;',
            'send spam or unsolicited messages, or post your code where the platform rules forbid it;',
            'ask anyone for their password, PIN or verification codes, or open or operate accounts for other people.',
          ]}
        />
        <Sub>Suspension and ending the appointment</Sub>
        <P>
          We may suspend or end an appointment at any time, including if you break these Terms or become inactive. A suspended
          ambassador account stops earning. If an appointment ends, we will pay out your remaining ambassador balance under the
          payout rules, after deducting any earnings that are reversed or under review for fraud or abuse.
        </P>
      </>
    ),
  },
  {
    id: 'programme-rules',
    title: <>Rules for all programmes</>,
    body: (
      <>
        <P>
          The welcome bonus, referral programme and ambassador programme are promotional benefits offered at our discretion. They
          are not wages, interest or a return on money, and they are not a legal entitlement beyond what you have already earned
          under these Terms.
        </P>
        <List
          items={[
            'Self-referral is prohibited. You may not sign up with your own code, refer accounts you control, or earn from accounts opened with false, borrowed or shared identities, devices or bank accounts.',
            'Transactions made only to trigger a reward, such as circular trades or trades with no genuine purpose, do not qualify.',
            'We may hold a reward or earning while we check suspected abuse, and may cancel or reverse it, recover it from any of your balances, and suspend or close the accounts involved if we find abuse.',
            'Rewards and earnings linked to a transaction that is cancelled, refunded, reversed or found to be fraudulent may be reversed.',
            'You are responsible for any tax that applies to what you earn.',
            'We may change, pause or end any programme, or change its amounts and rules, at any time. We will show the changes in the app. Changes do not reduce rewards or earnings already credited to you under the rules in force at the time.',
            'Our records of sign ups, qualifying transactions, rewards and earnings are final, unless there is a clear error. If you believe something is wrong, contact support within 30 days.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: <>Acceptable use</>,
    body: (
      <>
        <P>You must not use the Service to, or allow anyone else to:</P>
        <List
          items={[
            'break any law, including laws on money laundering, terrorist financing, fraud, sanctions and cybercrime;',
            'launder money, move the proceeds of crime, or hide the source or owner of funds;',
            'use another person’s identity, documents, bank account or wallet, or give false information;',
            'create more than one account, or sell, rent or share your account;',
            'trade or operate a business through the Service in a way we have not approved;',
            'attack, probe, overload, scrape, reverse engineer or interfere with the Service, or use bots or automated tools to access it;',
            'upload malicious code or anything unlawful, abusive or infringing;',
            'use the Service in a way that harms us, other users or our partners.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'compliance',
    title: <>Our right to act</>,
    body: (
      <>
        <P>
          To meet our legal duties and protect users, we may, without prior notice where the law or the risk requires it: ask for
          more information; restrict, hold or freeze an account, a balance, a transaction or a withdrawal; decline a transaction; reverse a
          credit; and close an account. We may be required to report activity to regulators and law enforcement and to follow
          court orders. Where the law forbids us from telling you, we will not.
        </P>
        <P>
          We are not liable for losses caused by a step we reasonably take for these purposes.
        </P>
      </>
    ),
  },
  {
    id: 'availability',
    title: <>Availability and third parties</>,
    body: (
      <>
        <P>
          We work to keep the Service running, but we do not promise that it will always be available, fast or free of errors. We
          may suspend it for maintenance, upgrades or security, and parts of it can depend on banks, blockchain networks,
          telecoms and other third parties we do not control. We are not responsible for delays or failures caused by them,
          except as required by law.
        </P>
        <P>
          The Service may link to third-party websites and use third-party services. We are not responsible for their content
          or practices. You should keep the app updated, as older versions may stop working.
        </P>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: <>Intellectual property</>,
    body: (
      <>
        <P>
          The Service, including its name, logo, design, text and software, belongs to Bittrixpay or its licensors and is
          protected by law. We give you a personal, limited, non-exclusive, non-transferable and revocable licence to use the app
          for its intended purpose. You must not copy, modify, distribute or create derivative works from it, or use our brand,
          without our written permission.
        </P>
      </>
    ),
  },
  {
    id: 'closing-your-account',
    title: <>Closing your account</>,
    body: (
      <>
        <P>
          You can stop using the Service at any time and can delete your account from the Delete Account screen in the app.
          Please withdraw any remaining balance first.
        </P>
        <P>
          We may suspend or close your account, with or without notice where the law or the risk requires it, if you break these
          Terms, if we suspect fraud, abuse or unlawful activity, if we are required to by law, or if your account has been
          inactive for a long time. Where it is lawful and practical, we will tell you why.
        </P>
        <Notice title="Records are kept">
          Deleting or closing an account closes access to it and removes the personal data we no longer need. It does not delete
          your transaction records, your crypto records or your identity verification records. We keep these for as long as the
          law requires and as needed for investigations, disputes and legal claims, as our Privacy Policy explains.
        </Notice>
        <P>
          Closing an account does not affect anything that already happened or any right or duty that arose before it. Sections
          that by their nature should continue, including those on records, liability, indemnity and governing law, continue after
          closure.
        </P>
      </>
    ),
  },
  {
    id: 'liability',
    title: <>Liability</>,
    body: (
      <>
        <P>
          The Service is provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the fullest extent the law
          allows, we do not give any promise or warranty other than those set out in these Terms.
        </P>
        <P>To the fullest extent the law allows:</P>
        <List
          items={[
            'we are not liable for indirect or consequential loss, or for loss of profit, income, opportunity or data;',
            'we are not liable for losses from market movements, from your own mistakes (such as a wrong address, network, number or amount), from someone using your credentials because they were not kept secret, or from events outside our reasonable control such as network failures, outages, regulatory action or acts of third parties;',
            'our total liability to you for any claim connected with the Service is limited to the amount of the transaction the claim is about, or, if there is no such transaction, to the amount of fees you paid us in the three months before the claim.',
          ]}
        />
        <P>
          Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited, including liability for
          fraud or fraudulent misrepresentation, or any right you have under consumer protection law.
        </P>
        <Sub>Indemnity</Sub>
        <P>
          You agree to compensate us for losses, claims and costs (including reasonable legal fees) that we suffer because you
          broke these Terms or the law, gave false information, or used the Service unlawfully.
        </P>
      </>
    ),
  },
  {
    id: 'privacy-and-notices',
    title: <>Privacy and notices</>,
    body: (
      <>
        <P>
          Our Privacy Policy explains how we handle your personal data and forms part of these Terms. We may contact you in the
          app, by push notification, by email or by the phone number you gave us. Notices we send to these details are treated as
          received. Please keep your contact details current.
        </P>
      </>
    ),
  },
  {
    id: 'changes',
    title: <>Changes to these terms</>,
    body: (
      <>
        <P>
          We may update these Terms, for example when our services or the law change. We will post the new version here with a new
          date and, for significant changes, tell you in the app or by email before it takes effect. If you keep using the
          Service after the change takes effect, you accept the updated Terms. If you do not agree, you should stop using the
          Service and close your account.
        </P>
      </>
    ),
  },
  {
    id: 'governing-law',
    title: <>Governing law and disputes</>,
    body: (
      <>
        <P>
          These Terms are governed by the laws of the Federal Republic of Nigeria. If you have a complaint or a question about these
          Terms, please contact us first through the Help Center in the app so we can try to resolve it. If we cannot resolve it within 30 days, either of us may take the matter to the
          courts of competent jurisdiction in Nigeria, which have jurisdiction over it. Nothing here limits your right to complain
          to a regulator.
        </P>
      </>
    ),
  },
  {
    id: 'general',
    title: <>General</>,
    body: (
      <>
        <List
          items={[
            'These Terms and our Privacy Policy are the whole agreement between you and us about the Service.',
            'If any part of these Terms is found unenforceable, the rest stays in force.',
            'If we do not enforce a right straight away, we have not given it up.',
            'You may not transfer your rights under these Terms. We may transfer ours to a successor of our business.',
            'We are not responsible for failure or delay caused by events beyond our reasonable control.',
            'A person who is not a party to these Terms has no right to enforce them.',
          ]}
        />
      </>
    ),
  },
]

const INTRO = (
  <>
    These terms set out the rules for using Bittrixpay: what we provide, what we expect from you, how your transactions and records
    are handled, and what happens if something goes wrong. Please read them carefully.
  </>
)

export default function TermsOfService() {
  return <LegalLayout title="Terms of Service" updated="7 December 2026" intro={INTRO} sections={SECTIONS} />
}
