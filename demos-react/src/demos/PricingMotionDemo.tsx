import React, { useEffect, useState } from 'react';

interface Plan {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  badge?: string;
  description: string;
  features: string[];
}

const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 19,
    yearly: 15,
    description: 'For solo devs shipping crisp personal products.',
    features: ['10 interactive templates', 'CSS token starter', 'Community updates'],
  },
  {
    id: 'pro',
    name: 'Studio Pro',
    monthly: 49,
    yearly: 39,
    badge: 'Most Popular',
    description: 'For frontend engineers crafting production design systems.',
    features: ['Unlimited React & Angular kits', 'Motion choreography presets', 'Figma + TypeScript specs'],
  },
  {
    id: 'team',
    name: 'Team Scale',
    monthly: 99,
    yearly: 79,
    description: 'Multi-brand component libraries & review seats.',
    features: ['Shared workspace tokens', 'Priority architecture review', 'Custom animation audits'],
  },
];

const AnimatedNumber: React.FC<{ value: number }> = ({ value }) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;

    const duration = 320;
    const startTime = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <span>{display}</span>;
};

export const PricingMotionDemo: React.FC = () => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<string>('pro');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="react-demo-stage">
      <div className="pricing-wrapper">
        <div className="pricing-header">
          <span className="eyebrow">React 18 · Interactive Pricing</span>
          <h2>Transparent plans with smooth state motion</h2>

          <div className="billing-toggle" role="group" aria-label="Billing interval">
            <span className={`toggle-thumb ${billing === 'yearly' ? 'right' : ''}`} />
            <button
              type="button"
              className={billing === 'monthly' ? 'active' : ''}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={billing === 'yearly' ? 'active' : ''}
              onClick={() => setBilling('yearly')}
            >
              Yearly <em>Save 20%</em>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => {
            const price = billing === 'monthly' ? plan.monthly : plan.yearly;
            const isSelected = selectedPlan === plan.id;

            return (
              <div
                key={plan.id}
                className={`pricing-card ${plan.badge ? 'featured' : ''} ${isSelected ? 'selected' : ''}`}
                onMouseMove={handleMouseMove}
                onClick={() => setSelectedPlan(plan.id)}
              >
                <div className="card-spotlight" />
                <div className="plan-top">
                  <h3>{plan.name}</h3>
                  {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                </div>
                <p className="plan-desc">{plan.description}</p>

                <div className="plan-price">
                  <span className="currency">$</span>
                  <strong>
                    <AnimatedNumber value={price} />
                  </strong>
                  <span className="period">/mo</span>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>✓ {feat}</li>
                  ))}
                </ul>

                <button type="button" className={`plan-cta ${isSelected ? 'active' : ''}`}>
                  {isSelected ? 'Selected Plan ✓' : `Choose ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
