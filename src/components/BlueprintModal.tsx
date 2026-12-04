import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { BlueprintItem } from '../data/portfolioData';

interface BlueprintModalProps {
  blueprint: BlueprintItem | null;
  onClose: () => void;
}

const SUBSCRIBER_PROFILES = [
  {
    id: 'critical-care',
    label: 'Critical Care RN',
    firstName: 'Maya',
    segment: 'CriticalCare',
    region: 'California',
    consent: 'True',
    headline: 'Priority Critical Care Opportunities in Your Region',
    cta: 'View California ICU Placements',
  },
  {
    id: 'allied-health',
    label: 'Allied Health',
    firstName: 'David',
    segment: 'AlliedHealth',
    region: 'Texas',
    consent: 'True',
    headline: 'Curated Weekly Roles Tailored to Your Profile',
    cta: 'Explore Texas Allied Roles',
  },
  {
    id: 'fallback',
    label: 'Fallback / Guest',
    firstName: 'Colleague',
    segment: 'General',
    region: 'United States',
    consent: 'Pending',
    headline: 'Curated Weekly Roles Tailored to Your Profile',
    cta: 'Complete Your Specialty Preferences',
  },
];

const JOURNEY_NODES = [
  {
    id: 'entry',
    step: '01',
    title: 'CRM Entry Event',
    type: 'Salesforce Data Source',
    detail:
      'Triggers automatically when a new qualified lead or candidate record is synced into Contact Builder with a valid EmailAddress.',
  },
  {
    id: 'consent',
    step: '02',
    title: 'GDPR Consent Split',
    type: 'Decision Split',
    detail:
      'Verifies GDPR_Consent == True and Suppression_Flag == False before entering promotional messaging paths.',
  },
  {
    id: 'email1',
    step: '03',
    title: 'Dynamic Welcome Email',
    type: 'Email Activity + AMPscript',
    detail:
      'Renders personalized greeting, specialty track, and CloudPages preference center link via AMPscript LookupRows.',
  },
  {
    id: 'wait',
    step: '04',
    title: '3-Day Wait & Engagement Check',
    type: 'Engagement Split',
    detail:
      'Evaluates email open/click engagement after 72 hours; routes unengaged contacts into an A/B subject-line re-send path.',
  },
];

const MOBILE_CHANNELS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    sender: 'Verified Business Account',
    preview:
      'Hi Rahul, your compliance verification for the upcoming shift cycle is confirmed. Reply 1 to view schedule details or 2 to update preferences.',
    meta: 'Approved Template · Dynamic Variables · Opt-out footer compliant',
  },
  {
    id: 'sms',
    label: 'SMS Studio',
    sender: 'Short Code · 56241',
    preview:
      'Alert: Priority interview slot opened for Registered Nurse (ICU) in Austin, TX. Tap to confirm: https://prefs.example/s/84k2. Reply STOP to opt out.',
    meta: '154 chars · Single SMS Segment · STOP/HELP keyword handling',
  },
  {
    id: 'push',
    label: 'Mobile Push',
    sender: 'MobileApp Notification',
    preview:
      'New Credential Match: 3 facilities matching your profile just posted urgent openings. Open app to review shifts.',
    meta: 'Deep-link payload · Time-zone send throttling enabled',
  },
];

export default function BlueprintModal({ blueprint, onClose }: BlueprintModalProps) {
  const [selectedProfileId, setSelectedProfileId] = useState(SUBSCRIBER_PROFILES[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState(JOURNEY_NODES[0].id);
  const [selectedMobileId, setSelectedMobileId] = useState(MOBILE_CHANNELS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!blueprint) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [blueprint, onClose]);

  if (!blueprint) return null;

  const activeProfile =
    SUBSCRIBER_PROFILES.find((p) => p.id === selectedProfileId) ?? SUBSCRIBER_PROFILES[0];
  const activeNode = JOURNEY_NODES.find((n) => n.id === selectedNodeId) ?? JOURNEY_NODES[0];
  const activeMobile =
    MOBILE_CHANNELS.find((m) => m.id === selectedMobileId) ?? MOBILE_CHANNELS[0];

  const handleCopyCode = async () => {
    if (!blueprint.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(blueprint.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#04070D]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#0F1726] border border-white/15 shadow-2xl text-[#F4F7FC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-[#0F1726]/95 backdrop-blur-sm border-b border-white/12">
          <div>
            <div className="text-xs font-semibold text-[#8BB8E8] mb-1">
              <span>{blueprint.index}</span>
              <span aria-hidden="true" className="mx-2 text-white/30">
                ·
              </span>
              <span>{blueprint.categoryLabel}</span>
              <span aria-hidden="true" className="mx-2 text-white/30">
                ·
              </span>
              <span className="text-[#9AA6B8]">{blueprint.context}</span>
            </div>
            <h3
              id="blueprint-modal-title"
              className="text-xl sm:text-2xl font-extrabold text-white tracking-tight"
            >
              {blueprint.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#9AA6B8] hover:text-white hover:bg-white/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BB8E8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-7">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <h4 className="text-xs font-bold text-[#8BB8E8] mb-2">Architecture Overview</h4>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#C4CEDD]">
                {blueprint.description}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#152236] border border-[#5C8AB8]/35">
              <div className="text-xs font-bold text-[#CFE0F5] mb-1.5">Operational Outcome</div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#C4CEDD]">
                {blueprint.impactFocus}
              </p>
            </div>
          </div>

          {/* Interactive Previews */}
          {blueprint.previewType === 'ampscript-demo' && (
            <div className="rounded-xl border border-white/12 overflow-hidden bg-[#0A101B]">
              <div className="px-4 py-3 bg-[#131E30] border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-white">
                  Interactive AMPscript Personalization Preview
                </span>
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0A101B] border border-white/10 rounded-lg">
                  {SUBSCRIBER_PROFILES.map((profile) => (
                    <button
                      key={profile.id}
                      type="button"
                      onClick={() => setSelectedProfileId(profile.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        selectedProfileId === profile.id
                          ? 'bg-[#36506B] text-white'
                          : 'text-[#9AA6B8] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {profile.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
                <div className="p-4 sm:p-5 bg-[#0A101B]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#8BB8E8]">Email_Personalization.amp</span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#CFE0F5] hover:text-white bg-white/10 rounded-md transition-colors"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="font-mono text-xs leading-relaxed overflow-x-auto text-[#DCEBFB]">
                    <code>{blueprint.codeSnippet}</code>
                  </pre>
                </div>

                <div className="p-5 bg-[#111B2B] flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#9AA6B8] mb-4 pb-3 border-b border-white/10 flex flex-wrap gap-x-4 gap-y-1 font-mono">
                      <span>Region: {activeProfile.region}</span>
                      <span>Consent: {activeProfile.consent}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#8BB8E8] mb-1">Rendered Email Preview</p>
                    <h5 className="text-lg font-bold text-white mb-3">{activeProfile.headline}</h5>
                    <p className="text-sm text-[#C4CEDD] leading-relaxed mb-5">
                      Hello {activeProfile.firstName}, based on your{' '}
                      <strong className="font-semibold text-white">{activeProfile.segment}</strong>{' '}
                      preferences in {activeProfile.region}, we have prepared your latest personalized update.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#36506B] rounded-lg">
                      {activeProfile.cta}
                    </span>
                    <span className="text-xs text-[#8BB8E8]">Safe fallback verified</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {blueprint.previewType === 'journey-flow' && (
            <div className="rounded-xl border border-white/12 overflow-hidden bg-[#0A101B]">
              <div className="px-4 py-3 bg-[#131E30] border-b border-white/12">
                <span className="text-xs font-semibold text-white">
                  Interactive Journey Builder Flow Inspector (Click a node)
                </span>
              </div>
              <div className="p-5 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {JOURNEY_NODES.map((node) => {
                    const active = node.id === selectedNodeId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`text-left p-4 rounded-xl border transition-colors ${
                          active
                            ? 'bg-[#36506B] text-white border-[#8BB8E8]'
                            : 'bg-[#111B2B] text-[#F4F7FC] border-white/12 hover:border-[#5C8AB8]'
                        }`}
                      >
                        <div className="font-mono text-xs mb-1 text-[#CFE0F5]">
                          {node.step} · {node.type}
                        </div>
                        <div className="text-sm font-bold">{node.title}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="p-4 rounded-xl bg-[#152236] border border-[#5C8AB8]/35">
                  <div className="text-xs font-bold text-[#CFE0F5] mb-1">
                    {activeNode.step}. {activeNode.title} ({activeNode.type})
                  </div>
                  <p className="text-sm text-[#DCEBFB] leading-relaxed">{activeNode.detail}</p>
                </div>
              </div>
            </div>
          )}

          {blueprint.previewType === 'sql-query' && (
            <div className="rounded-xl border border-white/12 overflow-hidden bg-[#0A101B]">
              <div className="px-4 py-3 bg-[#131E30] border-b border-white/12 flex items-center justify-between">
                <span className="font-mono text-xs text-[#8BB8E8]">
                  Automation_Studio_90Day_Engaged.sql
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#CFE0F5] hover:text-white bg-white/10 rounded-md transition-colors"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy SQL'}</span>
                </button>
              </div>
              <pre className="p-5 font-mono text-xs leading-relaxed overflow-x-auto text-[#DCEBFB]">
                <code>{blueprint.codeSnippet}</code>
              </pre>
              <div className="p-4 bg-[#111B2B] border-t border-white/12 text-xs text-[#9AA6B8]">
                Target Data Extension:{' '}
                <span className="font-mono text-white">Engaged_Sendable_Audience_DE</span> ·
                Action: Overwrite · Consent Gate: GDPR_Consent = True
              </div>
            </div>
          )}

          {blueprint.previewType === 'mobile-channels' && (
            <div className="rounded-xl border border-white/12 overflow-hidden bg-[#0A101B]">
              <div className="px-4 py-3 bg-[#131E30] border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-white">
                  Mobile Studio Channel Preview
                </span>
                <div className="flex items-center gap-1 p-1 bg-[#0A101B] border border-white/10 rounded-lg">
                  {MOBILE_CHANNELS.map((channel) => (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setSelectedMobileId(channel.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        selectedMobileId === channel.id
                          ? 'bg-[#36506B] text-white'
                          : 'text-[#9AA6B8] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {channel.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-5 bg-[#111B2B] space-y-3">
                <div className="text-xs font-semibold text-[#8BB8E8]">{activeMobile.sender}</div>
                <div className="p-4 rounded-xl bg-[#18273B] border border-[#5C8AB8]/35 text-sm text-white leading-relaxed">
                  {activeMobile.preview}
                </div>
                <div className="text-xs text-[#9AA6B8] font-mono">{activeMobile.meta}</div>
              </div>
            </div>
          )}

          {/* Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/12">
            <div>
              <h4 className="text-xs font-bold text-[#8BB8E8] mb-3">
                Key Implementation Deliverables
              </h4>
              <ul className="space-y-2 text-sm text-[#C4CEDD]">
                {blueprint.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-xs bg-[#5C8AB8] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-[#8BB8E8] mb-3">Technologies Applied</h4>
              <p className="text-sm text-[#C4CEDD] leading-relaxed">
                {blueprint.tools.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
