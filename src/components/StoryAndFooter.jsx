import React, { useState } from 'react';
import { ArrowRight, Clock, MapPin, Phone, Star, CheckCircle2 } from 'lucide-react';
import { dbService } from '../services/dbService';
import { useShop } from '../context/ShopContext';

const LOCATIONS = [
  {
    city: 'Colombo 07 · Flagship Bakery & Grill',
    address: '42 Ward Place, Cinnamon Gardens, Colombo 00700',
    hours: 'Daily · 10:00 AM – 11:30 PM',
    phone: '+94 11 269 4480',
    badge: 'Open Now · Dine-In & Pickup',
  },
  {
    city: 'Galle Fort · Heritage Courtyard',
    address: '18 Pedlar Street, Galle Fort, Galle 80000',
    hours: 'Daily · 11:00 AM – 10:30 PM',
    phone: '+94 91 224 8810',
    badge: 'Wood-Fired Patio',
  },
  {
    city: 'Kandy · Highland Bakehouse',
    address: '09 Peradeniya Road, Kandy 20000',
    hours: 'Tue–Sun · 10:30 AM – 10:00 PM',
    phone: '+94 81 220 3390',
    badge: 'Fresh Morning Brioche',
  },
];

export default function StoryAndFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast, setIsAuthModalOpen } = useShop();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    await dbService.subscribeNewsletter(newsletterEmail.trim());
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Subscribed to Ceylon Bun Co. fresh-batch alerts!');
  };

  return (
    <>
      {/* =====================================================================
          BRAND STORY & FLAGSHIP LOCATIONS (#story)
      ===================================================================== */}
      <section id="story" className="py-24 bg-[#EADAC3] text-[#2B2118] border-t border-[#2B2118]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-[#D95D1E]">
                OUR STORY · EST. COLOMBO
              </p>
              <h2 className="editorial-headline text-[44px] sm:text-[60px] font-bold uppercase text-[#2B2118]">
                FRENCH BRIOCHE CRAFT MEETS CEYLON FIRE.
              </h2>
              <p className="text-[#4A382B] text-[15.5px] leading-relaxed">
                Sri Lanka has loved bakery buns for generations—from warm roadside tea-shop maalu paan to late-night Colombo street grills. <strong>Ceylon Bun Co.</strong> was founded to elevate the humble bun into an obsession.
              </p>
              <p className="text-[#4A382B] text-[15.5px] leading-relaxed">
                We start with 24-hour cold-fermented French butter brioche, sear artisan links and coastal catch over glowing coconut-shell embers, and finish every plate with house-made Ceylon condiments and crispy Jaffna shallots.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-3">
                <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#2B2118]/10">
                  <span className="editorial-headline text-3xl sm:text-4xl font-black text-[#2B2118]">
                    24h
                  </span>
                  <span className="block text-[12px] text-[#5C4938] mt-1 font-medium">
                    Cold Dough Proof
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#2B2118]/10">
                  <span className="editorial-headline text-3xl sm:text-4xl font-black text-[#2B2118]">
                    4.9★
                  </span>
                  <span className="block text-[12px] text-[#5C4938] mt-1 font-medium">
                    2,900+ Guest Reviews
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF5EC] border border-[#2B2118]/10">
                  <span className="editorial-headline text-3xl sm:text-4xl font-black text-[#2B2118]">
                    100%
                  </span>
                  <span className="block text-[12px] text-[#5C4938] mt-1 font-medium">
                    Baked Fresh Daily
                  </span>
                </div>
              </div>
            </div>

            {/* Locations Stack */}
            <div className="lg:col-span-6 space-y-4">
              {LOCATIONS.map((loc, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#FAF5EC] border border-[#2B2118]/12 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-serif text-[20px] font-bold text-[#2B2118]">{loc.city}</h3>
                    <span className="px-3 py-1 rounded-full bg-[#2B2118] text-[#F5EDE0] text-[11px] font-mono font-semibold">
                      {loc.badge}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-[13.5px] text-[#5C4938]">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#D95D1E] shrink-0" />
                      <span>{loc.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#D95D1E] shrink-0" />
                      <span>{loc.hours}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#D95D1E] shrink-0" />
                      <span>{loc.phone}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EDITORIAL FOOTER
      ===================================================================== */}
      <footer className="bg-[#1B120C] text-[#F5EDE0] pt-20 pb-12 border-t border-[#F2A922]/20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-[#F5EDE0]/12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="font-display font-bold text-[28px] leading-[0.9] uppercase tracking-tight">
                CEYLON
                <br />
                BUN CO<span className="text-[#F2A922]">.</span>
              </div>
              <p className="text-[14px] text-[#F5EDE0]/70 max-w-sm leading-relaxed">
                Artisan butter-toasted brioche buns, coconut-ember seared gourmet links, and bold Sri Lankan condiments crafted to crave.
              </p>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#F2A922] hover:underline"
              >
                <span>Join the Crave Loyalty Club (+250 pts)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Links */}
            <div className="lg:col-span-2 space-y-3 text-[14px]">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2A922] font-semibold">
                Explore
              </h4>
              <ul className="space-y-2.5 text-[#F5EDE0]/75">
                <li><a href="#top" className="hover:text-white">Showcase</a></li>
                <li><a href="#menu" className="hover:text-white">Full Menu</a></li>
                <li><a href="#craft" className="hover:text-white">Bun Anatomy</a></li>
                <li><a href="#ingredients" className="hover:text-white">Ingredients</a></li>
                <li><a href="#story" className="hover:text-white">Our Story</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3 text-[14px]">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2A922] font-semibold">
                Bakehouses
              </h4>
              <ul className="space-y-2.5 text-[#F5EDE0]/75">
                <li>Colombo 07 Flagship</li>
                <li>Galle Fort Courtyard</li>
                <li>Kandy Arcade</li>
                <li>Private Event Grill</li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2A922] font-semibold">
                Fresh Out Of The Oven Alerts
              </h4>
              <p className="text-[13.5px] text-[#F5EDE0]/70">
                Get notified about limited weekend Jaffna Crab drops and secret chef buns.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-[#F2A922] text-sm font-medium py-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>You’re on the list for hot batch drops!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 px-4 py-3 rounded-full bg-[#2B1D14] border border-[#F5EDE0]/20 text-[13.5px] text-[#F5EDE0] placeholder-[#F5EDE0]/40 focus:outline-none focus:border-[#F2A922]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#F2A922] hover:bg-[#FFBA38] text-[#1F160F] text-[13.5px] font-bold transition shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#F5EDE0]/50">
            <p>© {new Date().getFullYear()} Ceylon Bun Co. All rights reserved.</p>
            <p className="font-mono">Colombo · Galle · Kandy · MongoDB-Ready Commerce Architecture</p>
          </div>
        </div>
      </footer>
    </>
  );
}
