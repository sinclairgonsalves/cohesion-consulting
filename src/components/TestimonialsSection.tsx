import React from 'react';
import { Star, Quote } from 'lucide-react';

// ---------------------------------------------------------------------------
// REAL CLIENT TESTIMONIALS — provided by the owner, Nov 24, 2026.
// Quotes are rewritten for clarity from the clients' own words; names and
// businesses are as provided. Add new testimonials here only with the
// client's permission.
// ---------------------------------------------------------------------------
const TESTIMONIALS = [
  {
    quote:
      'Within two to three weeks, our visibility on Google jumped — and they got our Google Business Profile suspension revoked. Their internal strategist handled the whole thing, and the phone started ringing again almost immediately.',
    attribution: "Dan Truso — Sally's HVAC, Ontario",
  },
  {
    quote:
      "The leads started coming in right away. For a cleaning business, that's everything — and they keep coming.",
    attribution: 'Luke Standy — Cleaning Businesses, Ontario',
  },
  {
    quote:
      'Solid experience from start to finish. Our Google Business Profile performance is up around 15%, and the support has been smooth throughout.',
    attribution: 'Kevin Stanford, Founder — HVAC Business, Ontario',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#09090b] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono mb-3">
            <span>Client Testimonials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-display tracking-tight leading-tight">
            What local business owners say about working with us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.attribution}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#141416] to-[#0e0e10] border border-white/10 flex flex-col"
            >
              <Quote className="w-5 h-5 text-white/30 mb-4" />
              <div className="flex gap-0.5 mb-3" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-white fill-white" />
                ))}
              </div>
              <blockquote className="text-sm text-zinc-300 leading-relaxed font-sans flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-white/5 text-xs text-zinc-400 font-mono">
                {t.attribution}
              </figcaption>
            </figure>
          ))}

          {/* Sixth slot: invitation to become the next story */}
          <div className="p-6 rounded-2xl bg-white text-black flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold font-display mb-2">Your company could be next</h3>
              <p className="text-sm text-zinc-700 leading-relaxed font-sans">
                Book a free ads audit and find out what your Google Ads and Local Services
                Ads should be doing for you.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-5 px-5 py-3 text-xs font-semibold text-white bg-black hover:bg-zinc-800 rounded-xl transition-all self-start"
            >
              Book a Free Ads Audit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
