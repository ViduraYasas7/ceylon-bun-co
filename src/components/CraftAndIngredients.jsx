import React, { useState } from 'react';
import { Check, Flame, Layers, Sparkles, Wheat } from 'lucide-react';
import { MENU_PRODUCTS } from '../data/menuData';
import { useShop } from '../context/ShopContext';

const CRAFT_LAYERS = [
  {
    id: 'brioche',
    num: '01',
    name: '24-Hour Fermented Milk-Butter Brioche',
    detail:
      'Cold-proofed overnight with cultured highland butter and organic free-range egg glaze, split at the crown and griddle-toasted in clarified ghee.',
  },
  {
    id: 'sausage',
    num: '02',
    name: 'Coconut-Shell Charcoal Seared Link',
    detail:
      'Coarsely ground gourmet cuts seasoned with Tellicherry black pepper, roasted coriander, and smoked paprika over 420°C glowing charcoal grates.',
  },
  {
    id: 'cheddar',
    num: '03',
    name: '18-Month Aged Farmhouse Cheddar',
    detail:
      'Thick-cut sharp cheddar slices torched directly onto the sizzling link so every corner melts into the warm toasted brioche pocket.',
  },
  {
    id: 'mustard',
    num: '04',
    name: 'Ceylon Mustard & Jalapeño Dill Relish',
    detail:
      'Stone-milled yellow & brown Sri Lankan mustard seeds emulsified with wild kithul nectar alongside crisp house-brined dill pickles.',
  },
  {
    id: 'onions',
    num: '05',
    name: 'Flash-Crisped Jaffna Red Shallots',
    detail:
      'Paper-thin red shallots fried in small copper batches until golden and shatteringly crisp—crowning every bun with signature crunch.',
  },
];

const INGREDIENTS_CARDS = [
  {
    tag: 'COLOMBO BAKERY MILL',
    title: 'Unbleached Artisan Flour & Cultured Butter',
    desc: 'Zero preservatives or dough conditioners—baked in small batches four times daily for pillowy crumb and caramelized crust.',
  },
  {
    tag: 'KANDY & MATALE SPICE GARDENS',
    title: 'True Ceylon Alba Cinnamon & Mustard Seed',
    desc: 'Single-estate spices harvested in Sri Lanka’s central highlands give our glazes, seeni sambol, and buns unmistakable warmth.',
  },
  {
    tag: 'HARDWOOD & COCONUT EMBER GRILL',
    title: 'Clean, High-Heat Natural Flame Sear',
    desc: 'Sustainable coconut-shell charcoal imparts clean, aromatic smokiness without bitterness—searing juices inside every link.',
  },
  {
    tag: 'MORNING MARKET PICKLING',
    title: 'Crisp Pickles, Kochchi & Herbs',
    desc: 'Cucumbers, red shallots, green chilies, and curry leaves delivered at dawn and pickled in-house with organic cane vinegar.',
  },
];

export default function CraftAndIngredients() {
  const [enabledLayers, setEnabledLayers] = useState({
    brioche: true,
    sausage: true,
    cheddar: true,
    mustard: true,
    onions: true,
  });
  const [explodedView, setExplodedView] = useState(true);
  const { addToCart } = useShop();

  const toggleLayer = (id) => {
    if (id === 'brioche') return; // Base bun always stays
    setEnabledLayers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* =====================================================================
          INTERACTIVE ANATOMY OF A BUN (#craft)
      ===================================================================== */}
      <section id="craft" className="py-24 bg-[#231710] text-[#F5EDE0] overflow-hidden">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F2A922] mb-3">
                INTERACTIVE CRAFT STUDIO
              </p>
              <h2 className="editorial-headline text-[42px] sm:text-[58px] font-bold uppercase">
                ANATOMY OF THE CRAVE
              </h2>
            </div>

            <button
              onClick={() => setExplodedView((v) => !v)}
              className="self-start inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#F2A922]/50 bg-[#F2A922]/10 hover:bg-[#F2A922]/20 text-[#F2A922] text-[13px] font-semibold transition"
            >
              <Layers className="w-4 h-4" />
              <span>{explodedView ? 'Assemble Layers Together' : 'Explode 3D Layers'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Interactive Live Layer Preview Stage */}
            <div className="lg:col-span-6 bg-gradient-to-b from-[#332215] to-[#1B110B] rounded-3xl p-8 sm:p-12 border border-[#F5EDE0]/10 relative min-h-[430px] sm:min-h-[500px] flex items-center justify-center">
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 52%, rgba(242,169,34,0.16) 0%, transparent 68%)',
                }}
              />

              <div className="relative w-full max-w-[500px] aspect-[1200/896]">
                {/* Base Brioche */}
                <img
                  src="/assets/bun-base.png"
                  alt="Brioche Base"
                  className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 z-[1]"
                  style={{
                    transform: explodedView ? 'translateY(52px)' : 'translateY(0px)',
                  }}
                />

                {/* Sausage */}
                <img
                  src="/assets/sausage-fitted.png"
                  alt="Grilled Sausage"
                  className="absolute inset-0 w-full h-full object-contain transition-all duration-500 z-[2]"
                  style={{
                    opacity: enabledLayers.sausage ? 1 : 0,
                    transform: explodedView ? 'translateY(14px)' : 'translateY(0px)',
                  }}
                />

                {/* Front Lip */}
                <img
                  src="/assets/bun-front-lip.png"
                  alt=""
                  className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 z-[3]"
                  style={{
                    transform: explodedView ? 'translateY(52px)' : 'translateY(0px)',
                  }}
                />

                {/* Melted Cheddar */}
                <img
                  src="/assets/cheddar-melt.png"
                  alt="Melted Cheddar"
                  className="absolute inset-0 w-full h-full object-contain transition-all duration-500 z-[4]"
                  style={{
                    opacity: enabledLayers.cheddar ? 1 : 0,
                    transform: explodedView ? 'translateY(-22px)' : 'translateY(0px)',
                  }}
                />

                {/* Mustard & Relish */}
                <img
                  src="/assets/mustard-relish.png"
                  alt="Mustard and Relish"
                  className="absolute inset-0 w-full h-full object-contain transition-all duration-500 z-[5]"
                  style={{
                    opacity: enabledLayers.mustard ? 1 : 0,
                    transform: explodedView ? 'translateY(-54px)' : 'translateY(0px)',
                  }}
                />

                {/* Crispy Onions */}
                <img
                  src="/assets/crispy-onions.png"
                  alt="Crispy Fried Shallots"
                  className="absolute inset-0 w-full h-full object-contain transition-all duration-500 z-[6]"
                  style={{
                    opacity: enabledLayers.onions ? 1 : 0,
                    transform: explodedView ? 'translateY(-86px)' : 'translateY(0px)',
                  }}
                />
              </div>

              <span className="absolute bottom-4 left-6 text-[12px] font-mono text-[#F5EDE0]/55">
                Click any layer on the right to toggle it live
              </span>
            </div>

            {/* Layer Accordion / Toggles */}
            <div className="lg:col-span-6 space-y-3.5">
              {CRAFT_LAYERS.map((layer) => {
                const active = enabledLayers[layer.id];
                return (
                  <div
                    key={layer.id}
                    onClick={() => toggleLayer(layer.id)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#332215] border-[#F2A922]/50 shadow-md'
                        : 'bg-[#1C120C]/60 border-[#F5EDE0]/10 opacity-55 hover:opacity-80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-[13px] font-bold px-2.5 py-1 rounded-lg bg-[#F2A922]/15 text-[#F2A922]">
                          {layer.num}
                        </span>
                        <div>
                          <h3 className="font-serif text-[19px] font-bold text-[#F5EDE0]">
                            {layer.name}
                          </h3>
                          <p className="text-[13.5px] text-[#F5EDE0]/70 mt-1 leading-relaxed">
                            {layer.detail}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          active
                            ? 'bg-[#F2A922] text-[#1F160F]'
                            : 'border border-[#F5EDE0]/30 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    </div>
                  </div>
                );
              })}

              <div className="pt-3">
                <button
                  onClick={() => {
                    const removed = CRAFT_LAYERS.filter((l) => !enabledLayers[l.id]).map(
                      (l) => `No ${l.name.split(' ').slice(-2).join(' ')}`
                    );
                    addToCart(MENU_PRODUCTS[0], 1, [], removed.join(', '));
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F2A922] hover:bg-[#FFBA38] text-[#1F160F] font-bold text-[14px] px-8 py-3.5 rounded-full transition shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Order Custom Build</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          INGREDIENTS & PROVENANCE (#ingredients)
      ===================================================================== */}
      <section id="ingredients" className="py-24 bg-[#FAF5EC] border-t border-[#2B2118]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-[#D95D1E] mb-3">
              UNCOMPROMISING SOURCING
            </p>
            <h2 className="editorial-headline text-[42px] sm:text-[56px] font-bold text-[#2B2118] uppercase mb-4">
              HONEST CEYLON &amp; ARTISAN INGREDIENTS
            </h2>
            <p className="text-[#5C4938] text-[15.5px] leading-relaxed">
              Every element inside a Ceylon Bun Co. creation is traceable to island spice growers, highland dairies, and our own Colombo fermentation room.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INGREDIENTS_CARDS.map((card, i) => (
              <div
                key={i}
                className="p-7 rounded-3xl bg-[#F5EDE0] border border-[#2B2118]/12 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform"
              >
                <div className="space-y-3">
                  <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-[#D95D1E] bg-[#D95D1E]/10 px-3 py-1 rounded-full">
                    {card.tag}
                  </span>
                  <h3 className="font-serif text-[22px] font-bold text-[#2B2118] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-[14px] text-[#5C4938] leading-relaxed">{card.desc}</p>
                </div>
                <div className="pt-4 border-t border-[#2B2118]/10 flex items-center justify-between text-[12px] font-mono text-[#2B2118]/60">
                  <span>BATCH VERIFIED</span>
                  <span>0{i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
