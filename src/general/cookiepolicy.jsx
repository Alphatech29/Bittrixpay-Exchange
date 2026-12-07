import { Link } from 'react-router'
import LegalLayout from '../components/site/LegalLayout'
import SiteButton from '../components/site/SiteButton'

const SECTIONS = [
  {
    id: 'what-are-cookies',
    title: <>What are cookies</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">
          Cookies are small text files a website can place in your browser to remember
          information between visits. Browsers also offer similar storage, such as local
          storage, that a site can use the same way without setting a formal cookie. This
          policy covers both.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-use',
    title: <>What we use on this Site</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">
          The Site keeps things minimal. The only piece of browser storage we set is:
        </p>
        <div className="mt-4">
          <h3 className="font-semibold text-content">Theme preference (local storage)</h3>
          <p className="mt-1 leading-relaxed">
            When you switch between light and dark mode, we save that choice in your
            browser&apos;s local storage so the Site remembers it on your next visit. This
            is strictly functional, is never sent to our servers, and contains no personal
            information.
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'third-party-resources',
    title: <>Third-party resources</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">
          A few elements on the Site are loaded from other providers to make pages work
          properly:
        </p>
        <ul className="mt-4 list-disc space-y-2.5 pl-4 marker:text-muted">
          <li>Google Fonts, to display the typeface used across the Site.</li>
          <li>
            CoinGecko&apos;s public price feed, to show live market prices on the home page.
          </li>
        </ul>
        <p className="mt-4 leading-relaxed">
          These requests may reach the provider&apos;s own servers to fetch the resource, but
          we do not use them to set advertising or tracking cookies, and we do not share
          your browsing activity with them.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-dont-use',
    title: <>What we don&apos;t use</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">This Site does not currently use:</p>
        <ul className="mt-4 list-disc space-y-2.5 pl-4 marker:text-muted">
          <li>Advertising or retargeting cookies.</li>
          <li>Third-party analytics or behavioural tracking scripts.</li>
          <li>Social media tracking pixels.</li>
        </ul>
        <p className="mt-4 leading-relaxed">
          If that ever changes, we will update this policy first and, where required, ask
          for your consent before anything new is set.
        </p>
      </>
    ),
  },
  {
    id: 'managing-storage',
    title: <>Managing cookies and storage</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">
          Because the Site only stores a theme preference, there is little to manage, but
          you are always in control of it. You can clear cookies and site data for
          bittrixpay.com from your browser&apos;s settings at any time; doing so simply
          resets the Site to its default light appearance on your next visit. Most browsers
          also let you block local storage entirely, though some sites, including this one,
          may lose small conveniences like a remembered theme as a result.
        </p>
      </>
    ),
  },
  {
    id: 'the-app',
    title: <>The Bittrixpay app</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">
          This policy covers bittrixpay.com only. The Bittrixpay mobile app does not use
          browser cookies at all; it keeps you signed in and remembers your settings using
          secure, on-device storage instead. That is described, along with everything else
          about how the app handles your information, in our{' '}
          <Link to="/privacy-policy" className="font-medium text-content underline decoration-accent decoration-2 underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: <>Changes to this policy</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">
          If the way this Site uses cookies or browser storage changes, we will update this
          page and revise the date at the top. Checking back here is the easiest way to stay
          current.
        </p>
      </>
    ),
  },
  {
    id: 'contact',
    title: <>Contact us</>,
    body: (
      <>
        <p className="mt-4 leading-relaxed">
          Questions about this Cookie Policy? Reach our support team anytime from inside the
          app&apos;s Help Center.
        </p>
        <SiteButton variant="solid" to="/" state={{ scrollTo: 'download' }} className="group mt-5">
          Get the app
        </SiteButton>
      </>
    ),
  },
]

const INTRO = <>This Cookie Policy explains how bittrixpay.com (the &quot;Site&quot;) uses cookies and similar browser storage, and the choices you have over them. We keep this simple on purpose: the Site does not run advertising or tracking cookies.</>

export default function CookiePolicy() {
  return <LegalLayout title="Cookie Policy" updated="22 September 2026" intro={INTRO} sections={SECTIONS} />
}
