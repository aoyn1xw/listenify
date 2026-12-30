import { useEffect, useState } from 'react'
import { PLAN_URL } from '../assets'
import { backendConfigured } from '../lib/config'
import { fetchPublicPlans, type PublicPlan } from '../lib/plans'
import { PORTAL_HREF } from '../lib/routes'

/** Bundled copy, shown until the database catalog loads or when it is unreachable. */
const fallbackPlans: PublicPlan[] = [
  {
    id: 'plus',
    name: 'Listenify Plus',
    price: '$1.99',
    currency: 'USD',
    summary: 'Enjoy ad-free listening and more personalization.',
    description: '',
    highlights: ['Ad-free listening', 'Additional themes & icons'],
    maxDevices: 1,
    featured: false,
    wide: false,
  },
  {
    id: 'pro',
    name: 'Listenify Pro',
    price: '$3.99',
    currency: 'USD',
    summary: 'Advanced customization and intelligent discovery.',
    description: '',
    highlights: ['All Plus benefits', 'Advanced StyleKit', 'Smart Shuffle & Song to Note', 'Advanced player layouts'],
    maxDevices: 1,
    featured: false,
    wide: false,
  },
  {
    id: 'premium',
    name: 'Listenify Premium',
    price: '$5.99',
    currency: 'USD',
    summary: 'Advanced audio and intelligence tools.',
    description: '',
    highlights: ['All Pro benefits', 'Advanced AX DJ & Sing', 'Advanced Audio Experience', 'Advanced Rewind statistics'],
    maxDevices: 2,
    featured: true,
    wide: false,
  },
  {
    id: 'unlimited',
    name: 'Listenify Unlimited',
    price: '$8.99',
    currency: 'USD',
    summary: 'Cloud storage, backups and device sync.',
    description: '',
    highlights: ['All Premium benefits', 'Extended cloud storage', 'Advanced cloud backups', 'Advanced device sync'],
    maxDevices: 5,
    featured: false,
    wide: true,
  },
  {
    id: 'one',
    name: 'Listenify One',
    price: '$11.99',
    currency: 'USD',
    summary: 'Everything Listenify offers.',
    description: '',
    highlights: ['All Unlimited benefits', 'Exclusive themes, icons & transitions', 'Early access to eligible features', 'Priority support'],
    maxDevices: 10,
    featured: false,
    wide: true,
  },
]

export default function Plans() {
  const [plans, setPlans] = useState<PublicPlan[]>(fallbackPlans)

  useEffect(() => {
    if (!backendConfigured()) return
    const controller = new AbortController()
    fetchPublicPlans(controller.signal)
      .then((loaded) => {
        if (loaded.length > 0) setPlans(loaded)
      })
      .catch(() => {
        // Keep the bundled plans when the catalog cannot be loaded.
      })
    return () => controller.abort()
  }, [])

  return (
    <section className="section" id="plans">
      <div className="wrap">
        <div className="section-head reveal plans-head">
          <span className="kicker">Paid plans</span>
          <h2>Pick the plan that fits you.</h2>
          <p>
            Five plans, from ad-free listening to everything Listenify offers. Prices are in US
            dollars, per month.
          </p>
          <a
            className="btn btn-primary plans-cta"
            href={PLAN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Purchase Paid Plans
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

        <div className="plans-grid">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`plan-card reveal${plan.wide ? ' plan-wide' : ''}${plan.featured ? ' plan-featured' : ''}`}
            >
              <header className="plan-head">
                <h3>{plan.name}</h3>
                {plan.price && (
                  <span className="plan-price">
                    {plan.price}
                    <small>/ month</small>
                  </span>
                )}
              </header>
              {plan.summary && <p className="plan-desc">{plan.summary}</p>}
              {plan.maxDevices > 0 && (
                <p className="plan-devices">
                  Up to {plan.maxDevices} {plan.maxDevices === 1 ? 'device' : 'devices'}
                </p>
              )}
              {plan.highlights.length > 0 && (
                <ul className="ticks plan-list">
                  {plan.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <a
                className={`btn platform-btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
                href={PLAN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get {plan.name.replace(/^Listenify\s+/i, '')}
              </a>
            </article>
          ))}
        </div>

        <p className="plans-note reveal">
          Billing, renewals and cancellation are handled by Patreon. Your Listenify account links to
          your Patreon membership.
        </p>

        <div className="claim-callout reveal">
          <div>
            <h3>Already bought a paid plan?</h3>
            <p>
              Open the purchase link from your confirmation. It shows your activation code there.
              Then redeem the code in the Listenify app.
            </p>
          </div>
          <a className="btn btn-primary" href={PORTAL_HREF}>
            Claim Purchase Code
          </a>
        </div>
      </div>
    </section>
  )
}
