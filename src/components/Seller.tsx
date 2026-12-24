import { CERTIFICATE_URL } from '../assets'

export default function Seller() {
  return (
    <section className="seller reveal" aria-labelledby="seller-title">
      <div className="seller-head">
        <div>
          <span className="kicker">Signing certificate</span>
          <h3 id="seller-title">How to Install Listenify</h3>
          <p>
            On iPhone and iPad, Listenify is installed with your own signing certificate. Here is
            the short version.
          </p>
        </div>
        <a
          className="btn btn-primary seller-btn"
          href={CERTIFICATE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get a certificate
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 17 17 7M9 7h8v8"
            />
          </svg>
        </a>
      </div>

      <ol className="seller-steps">
        <li className="seller-step">
          <span className="seller-number" aria-hidden="true">
            1
          </span>
          <div>
            <h4>Get a certificate</h4>
            <p>
              Buy one from{' '}
              <a href={CERTIFICATE_URL} target="_blank" rel="noopener noreferrer">
                DxSign
              </a>{' '}
              and choose a plan. PPQLESS is recommended.
            </p>
          </div>
        </li>
        <li className="seller-step">
          <span className="seller-number" aria-hidden="true">
            2
          </span>
          <div>
            <h4>Download your files</h4>
            <p>
              After checkout, grab your <code>.p12</code> and <code>.mobileprovision</code> from
              the DxSign dashboard.
            </p>
          </div>
        </li>
        <li className="seller-step">
          <span className="seller-number" aria-hidden="true">
            3
          </span>
          <div>
            <h4>Sign the app</h4>
            <p>Use those files to sign the Listenify .ipa you downloaded above.</p>
          </div>
        </li>
        <li className="seller-step">
          <span className="seller-number" aria-hidden="true">
            4
          </span>
          <div>
            <h4>Start listening</h4>
            <p>Install the signed app, finish onboarding, and enjoy your music.</p>
          </div>
        </li>
      </ol>
    </section>
  )
}
