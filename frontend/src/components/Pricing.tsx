/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, Shield, Zap, Sparkles, AlertCircle } from 'lucide-react';

interface PricingCardProps {
  name: string;
  price: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonId: string;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  name,
  price,
  description,
  features,
  isPopular = false,
  buttonId,
}) => {
  return (
    <div
      className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#0F1424] border transition-all duration-300 hover:translate-y-[-4px] hover:shadow-xl ${
        isPopular
          ? 'border-indigo-500 shadow-lg shadow-indigo-500/10 bg-gradient-to-b from-[#111833] to-[#0F1424]'
          : 'border-slate-800 hover:border-slate-700'
      }`}
    >
      {isPopular && (
        <span className="absolute -top-3 right-6 bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
          <Sparkles className="w-3 h-3" /> Most Popular
        </span>
      )}

      <div>
        <h3 className="text-lg font-bold text-white font-sans">{name}</h3>
        <p className="text-xs text-slate-400 font-sans mt-2 min-h-[32px]">{description}</p>

        <div className="mt-5 flex items-baseline gap-1">
          <span className="text-3xl font-extrabold text-white font-sans">${price}</span>
          <span className="text-sm font-medium text-slate-500">/ month</span>
        </div>

        <ul className="mt-6 space-y-3.5 border-t border-slate-800/80 pt-5">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-xs text-slate-300">
              <Check className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        {/* PayPal SDK Button Container Placeholder */}
        <div id={buttonId} className="w-full min-h-[44px] bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center p-3 text-center group cursor-pointer hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 group-hover:text-white">
            <Shield className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
            <span>Pay Securing with PayPal / Card</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1 font-mono">ID: {buttonId}</span>
        </div>
        
        <p className="text-[10px] text-center text-slate-500 mt-3 flex items-center justify-center gap-1">
          <Zap className="w-3 h-3 text-amber-500" /> Cancel anytime. Instant execution upgrade active.
        </p>
      </div>
    </div>
  );
};

export default function PricingSection() {
  const tiers = [
    {
      name: 'Basic Automation',
      price: 51,
      description: 'Ideal for sole cloud developers and automated scripts monitoring infrastructure.',
      features: [
        'Up to 1,000 automated server task runs',
        'In-memory telemetry CSV parsing & cleaning',
        'Standard execution webhook queues',
        '24/7 endpoint uptime supervision logs',
        'Full SSL client key security enforcement',
      ],
      buttonId: 'paypal-button-container-tier_1_51',
    },
    {
      name: 'Growth Automations',
      price: 83,
      description: 'Engineered for scaling startups demanding absolute minimal latency and fast script triggers.',
      features: [
        'Unlimited operations & server task runs',
        'Dynamic script callback webhook workers',
        'Multi-column telemetry anomaly filters',
        'Discord & Telegram operational event nodes',
        'Dedicated server queue resources',
        'Priority Slack customer support framework',
      ],
      isPopular: true,
      buttonId: 'paypal-button-container-tier_2_83',
    },
    {
      name: 'Enterprise Automation',
      price: 129,
      description: 'Constructed for continuous integration environments on custom cloud subnets.',
      features: [
        'Dedicated distributed script nodes cluster',
        'Enterprise multi-source automated pipeline execution',
        'Custom webhooks verification with HMAC validation',
        'Automated database audit backups & ledger exports',
        'Raw logs visual metrics report modules',
        'Underwritten SLA & personal uptime coordination representative',
      ],
      buttonId: 'paypal-button-container-tier_3_129',
    },
  ];

  return (
    <section className="py-20 bg-[#0B0F19] relative overflow-hidden" id="pricing-module">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
            Automated Pricing Tiers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans mt-4">
            A Plan Tailored for Real Global Scaling
          </h2>
          <p className="text-sm text-slate-450 mt-3 leading-relaxed">
            Hit your daily SaaS target with secure access tiers. Complete with PayPal integration, automatic credit renewal, and instant operational capability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <PricingCard key={tier.name} {...tier} />
          ))}
        </div>
      </div>
    </section>
  );
}
