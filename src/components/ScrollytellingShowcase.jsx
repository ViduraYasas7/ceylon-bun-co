import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Flame, Sparkles } from 'lucide-react';
import { MENU_PRODUCTS, TOPPING_SLIDES } from '../data/menuData';
import { useShop } from '../context/ShopContext';

function clamp(val, min = 0, max = 1) {
  return Math.min(max, Math.max(min, val));
}

function rangeProgress(p, start, end) {
  return clamp((p - start) / (end - start), 0, 1);
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function ScrollytellingShowcase() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const { addToCart, setSelectedProduct } = useShop();

  const heroSignatureDog = MENU_PRODUCTS[0];

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const scrollable = Math.max(1, rect.height - viewportH);
      const scrolled = -rect.top;
      const nextP = clamp(scrolled / scrollable, 0, 1);
      setProgress(nextP);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll-to-chapter helper for pagination dots
  const scrollToStage = (stageIndex) => {
    if (!containerRef.current) return;
    const top = containerRef.current.offsetTop;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetP = stageIndex / 6;
    window.scrollTo({
      top: top + scrollable * targetP,
      behavior: 'smooth',
    });
  };

  // --- PROGRESSIVE LAYER TIMINGS ACROSS 7 SECTIONS (progress: 0.00 -> 1.00) ---
  // Stage 0 (Hero: 0.00 - 0.12): Bun glides in from right edge to showcase spot
  const heroEntry = easeOutCubic(rangeProgress(progress, 0.0, 0.09));
  // Stage 1 (Grill: 0.10 - 0.25): Char-grilled sausage drops from above right into open bun!
  const sausageDrop = easeOutCubic(rangeProgress(progress, 0.10, 0.22));
  // Stage 2 (Cheese: 0.26 - 0.40): Melted aged cheddar drapes onto hot sausage
  const cheddarMelt = easeOutCubic(rangeProgress(progress, 0.26, 0.37));
  // Stage 3 (Mustard & Relish: 0.42 - 0.56): Pouring golden mustard stream + zig-zag ribbon & relish
  const mustardStream = rangeProgress(progress, 0.41, 0.55);
  const mustardRibbon = easeOutCubic(rangeProgress(progress, 0.44, 0.55));
  // Stage 4 (Layered Toppings: 0.58 - 0.72): Crispy golden fried shallots rain down & crown bun
  const onionRain = rangeProgress(progress, 0.58, 0.71);
  const onionCrown = easeOutCubic(rangeProgress(progress, 0.61, 0.72));
  // Stage 6 (Plated Finale: 0.85 - 0.96): Floating bun docks smoothly into plate-locked finale bun
  const plateLanding = easeOutCubic(rangeProgress(progress, 0.84, 0.95));
  const dockedCrossfade = easeOutCubic(rangeProgress(progress, 0.89, 0.96));

  // Horizontal & vertical choreography of the floating bun across sections
  const bunTranslateX = (1 - heroEntry) * 140 - Math.sin(progress * Math.PI * 2) * 16 * (1 - plateLanding);
  const bunTranslateY = -12 * Math.sin(progress * Math.PI * 6) * (1 - plateLanding) + plateLanding * 14;
  const bunRotate = (1 - heroEntry) * 5 - Math.sin(progress * Math.PI * 3) * 1.8 * (1 - plateLanding);
  const bunScale = 0.96 + 0.05 * Math.sin(progress * Math.PI) - plateLanding * 0.03;

  const activeSlide = TOPPING_SLIDES[slideIdx];

  return (
    <div id="top" ref={containerRef} className="relative w-full select-none">
      {/* =====================================================================
          STICKY FLOATING BUN STAGE OVERLAY (Glides across Sections 1-6 & docks in 7!)
      ===================================================================== */}
      <div
        className="sticky top-[74px] h-[calc(100vh-74px)] w-full pointer-events-none z-20 overflow-hidden -mb-[calc(100vh-74px)]"
        style={{ visibility: dockedCrossfade >= 0.99 ? 'hidden' : 'visible' }}
      >
        <div className="relative max-w-[1380px] mx-auto h-full px-4 sm:px-8 flex items-center justify-center lg:justify-end">
          {/* Pouring Vertical Golden Mustard Stream in Section 4 (Matches frame_105!) */}
          {mustardStream > 0.02 && mustardStream < 0.98 && (
            <div
              className="absolute right-[18%] lg:right-[23%] top-0 z-30 transition-opacity duration-150"
              style={{
                height: '52%',
                opacity: mustardStream < 0.8 ? 1 : (1 - mustardStream) * 5,
              }}
            >
              <svg width="44" height="100%" viewBox="0 0 44 400" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="mustardPourGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#D9820B" />
                    <stop offset="45%" stopColor="#FFCA28" />
                    <stop offset="75%" stopColor="#F5A614" />
                    <stop offset="100%" stopColor="#C47106" />
                  </linearGradient>
                </defs>
                <path
                  d="M14,0 Q22,120 19,240 Q17,330 22,400 L29,400 Q33,310 27,220 Q25,110 31,0 Z"
                  fill="url(#mustardPourGrad)"
                />
              </svg>
            </div>
          )}

          {/* Falling Crispy Fried Onion Particles in Section 5 (Matches frame_135!) */}
          {onionRain > 0.02 && onionRain < 0.96 && (
            <div
              className="absolute right-[10%] lg:right-[14%] top-[4%] w-[320px] h-[280px] z-30"
              style={{ opacity: Math.sin(onionRain * Math.PI) }}
            >
              {[
                { left: '22%', delay: 0.0, rot: -28 },
                { left: '38%', delay: 0.12, rot: 42 },
                { left: '52%', delay: 0.05, rot: -15 },
                { left: '65%', delay: 0.18, rot: 33 },
                { left: '30%', delay: 0.25, rot: 64 },
                { left: '58%', delay: 0.22, rot: -48 },
                { left: '45%', delay: 0.3, rot: 19 },
              ].map((flake, i) => {
                const localT = clamp((onionRain - flake.delay) / 0.7, 0, 1);
                return (
                  <span
                    key={i}
                    className="absolute w-7 h-2.5 rounded-full bg-gradient-to-r from-[#C87619] via-[#E89F38] to-[#9E540C] shadow-md"
                    style={{
                      left: flake.left,
                      top: `${localT * 210}px`,
                      transform: `rotate(${flake.rot + localT * 95}deg) scale(${1 - localT * 0.25})`,
                      opacity: 1 - localT * 0.4,
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Floating Parallax Cheddar Slices in Section 3 (Matches frame_075 & frame_090!) */}
          {progress > 0.22 && progress < 0.48 && (
            <>
              <img
                src="/assets/floating-cheese.png"
                alt=""
                className="hidden sm:block absolute right-[28%] lg:right-[31%] bottom-[8%] w-28 sm:w-36 z-10 drop-shadow-2xl"
                style={{
                  opacity: Math.sin(rangeProgress(progress, 0.22, 0.48) * Math.PI),
                  transform: `translateY(${(0.35 - progress) * 180}px) rotate(${-18 + progress * 65}deg)`,
                }}
              />
              <img
                src="/assets/floating-cheese.png"
                alt=""
                className="hidden sm:block absolute right-[6%] top-[12%] w-24 sm:w-32 z-10 drop-shadow-2xl"
                style={{
                  opacity: Math.sin(rangeProgress(progress, 0.24, 0.47) * Math.PI) * 0.9,
                  transform: `translateY(${(0.36 - progress) * -150}px) rotate(${38 - progress * 80}deg) scale(0.85)`,
                }}
              />
            </>
          )}

          {/* MAIN MULTI-LAYER COMPOSITED FLOATING BRIOCHE BUN */}
          <div
            className="relative w-[290px] xs:w-[360px] sm:w-[440px] lg:w-[570px] xl:w-[630px] aspect-[1200/896] lg:mr-2 xl:mr-6 translate-y-[16%] sm:translate-y-[12%] lg:translate-y-[2%] transition-opacity duration-150"
            style={{
              opacity: 1 - dockedCrossfade,
              transform: `translate3d(${bunTranslateX}px, ${bunTranslateY}px, 0) rotate(${bunRotate}deg) scale(${bunScale})`,
              willChange: 'transform, opacity',
            }}
          >
            {/* Dynamic Ground / Ambient Shadow Beneath Floating Bun */}
            <div
              className="absolute left-[14%] right-[12%] bottom-[6%] h-[16%] rounded-full blur-2xl transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(20,10,4,0.52) 0%, rgba(20,10,4,0) 72%)',
                transform: `translateY(${28 - plateLanding * 14}px) scale(${1 - plateLanding * 0.08})`,
              }}
            />

            {/* Layer 1: Base Split-Top Toasted Artisan Brioche Bun */}
            <img
              src="/assets/bun-base.png"
              alt="Artisan Toasted Brioche Bun"
              className="absolute inset-0 w-full h-full object-contain z-[1] drop-shadow-[0_22px_32px_rgba(24,12,4,0.38)]"
            />

            {/* Layer 2: Char-Grilled Gourmet Sausage (Drops from above & tucks behind front bun lip!) */}
            <img
              src="/assets/sausage-fitted.png"
              alt="Flame-Grilled Gourmet Sausage"
              className="absolute inset-0 w-full h-full object-contain z-[2]"
              style={{
                opacity: clamp(sausageDrop * 1.4, 0, 1),
                transform: `translate3d(${(1 - sausageDrop) * -18}px, ${(1 - sausageDrop) * -220}px, 0) scale(${0.92 + 0.08 * sausageDrop})`,
              }}
            />

            {/* Layer 3: Front Glossy Brioche Lip (Occludes lower edge of sausage for true 3D pocket!) */}
            <img
              src="/assets/bun-front-lip.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-contain z-[3]"
            />

            {/* Layer 4: Melted Aged Cheddar Blanket (Drapes warmly over sausage & front brioche lip!) */}
            <img
              src="/assets/cheddar-melt.png"
              alt="Torched Aged Cheddar"
              className="absolute inset-0 w-full h-full object-contain z-[4]"
              style={{
                opacity: clamp(cheddarMelt * 1.35, 0, 1),
                transform: `translate3d(0, ${(1 - cheddarMelt) * -130}px, 0) scale(${1.08 - 0.08 * cheddarMelt})`,
              }}
            />

            {/* Layer 5: Piped Ceylon Honey-Mustard Ribbon & Tangy Pickle Relish */}
            <img
              src="/assets/mustard-relish.png"
              alt="Ceylon Honey Mustard & Pickle Relish"
              className="absolute inset-0 w-full h-full object-contain z-[5]"
              style={{
                opacity: mustardRibbon,
                clipPath: `inset(0 ${(1 - mustardRibbon) * 100}% 0 0)`,
              }}
            />

            {/* Layer 6: Shatteringly Crisp Golden Fried Shallots */}
            <img
              src="/assets/crispy-onions.png"
              alt="Crispy Golden Fried Shallots"
              className="absolute inset-0 w-full h-full object-contain z-[6]"
              style={{
                opacity: onionCrown,
                transform: `translate3d(0, ${(1 - onionCrown) * -65}px, 0)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 1: HERO — "BUILT TO CRAVE." (Matches frame_000 - frame_030)
      ===================================================================== */}
      <section className="relative min-h-[calc(100vh-74px)] w-full bg-[#F5EDE0] flex items-center overflow-hidden border-b border-[#2B2118]/10">
        {/* Soft Warm Organic Studio Blob Behind Bun (Matches frame_000!) */}
        <div
          className="pointer-events-none absolute right-[-6%] sm:right-[4%] top-[14%] w-[360px] sm:w-[540px] h-[360px] sm:h-[520px] rounded-[48%_52%_60%_40%/44%_54%_46%_56%] bg-[#EADAC3]/75 blur-[2px]"
          aria-hidden="true"
        />

        {/* Curved Editorial Arc Text Above Bun (Matches "ONE premium toasted open brioche..." in frame_000!) */}
        <div className="pointer-events-none hidden md:block absolute right-[18%] lg:right-[22%] top-[10%] w-[340px] h-[180px] z-10">
          <svg viewBox="0 0 340 180" className="w-full h-full overflow-visible">
            <defs>
              <path id="heroBunArc1" d="M 24,155 A 155,135 0 0,1 305,95" />
              <path id="heroBunArc2" d="M 42,172 A 140,122 0 0,1 288,118" />
            </defs>
            <text className="fill-[#2B2118] text-[13px] font-semibold tracking-[0.02em]">
              <textPath href="#heroBunArc1" startOffset="6%">
                ONE 24-hour fermented split-top
              </textPath>
            </text>
            <text className="fill-[#2B2118]/80 text-[12.5px] font-medium tracking-[0.02em]">
              <textPath href="#heroBunArc2" startOffset="8%">
                golden butter-toasted brioche bun
              </textPath>
            </text>
          </svg>
        </div>

        <div className="relative z-30 max-w-[1380px] mx-auto w-full px-4 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6 max-w-xl">
            <p className="font-mono text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#5C4938]">
              CEYLON ARTISAN EDITORIAL
            </p>
            <h1 className="editorial-headline text-[64px] xs:text-[78px] sm:text-[96px] xl:text-[112px] font-black text-[#2B2118] uppercase">
              BUILT
              <br />
              TO
              <br />
              CRAVE<span className="text-[#D95D1E]">.</span>
            </h1>
            <p className="text-[#4A382B] text-[15px] sm:text-[16px] leading-relaxed max-w-md">
              Scroll to witness our signature Colombo brioche creation come together—from warm glazed split-top crumb to hardwood-charred snap and crispy shallot finish.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center justify-center bg-[#2B2118] hover:bg-[#3F3023] text-[#F5EDE0] text-[14px] font-semibold px-8 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg"
              >
                Read More
              </a>
              <button
                onClick={() => setSelectedProduct(heroSignatureDog)}
                className="inline-flex items-center gap-2 border border-[#2B2118]/30 hover:border-[#2B2118] text-[#2B2118] text-[14px] font-semibold px-6 py-3.5 rounded-full transition-all bg-[#F5EDE0]/70 backdrop-blur-sm"
              >
                <span>Order Signature</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 h-[290px] sm:h-[360px] lg:h-[460px]" />
        </div>

        {/* Bottom Center Pagination Dots (Matches frame_000!) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {[0, 1, 2].map((d) => (
            <button
              key={d}
              onClick={() => scrollToStage(d)}
              aria-label={`Jump to chapter ${d + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                d === 0
                  ? 'bg-[#2B2118] scale-110'
                  : 'border border-[#2B2118]/60 bg-transparent hover:bg-[#2B2118]/30'
              }`}
            />
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: GRILL — "GRILLED TO PERFECTION" (Matches frame_045 - frame_060)
      ===================================================================== */}
      <section className="relative min-h-screen w-full bg-[#1D120B] text-[#F5EDE0] flex items-center overflow-hidden">
        {/* Custom Generated Charcoal Grill Grates & Brick Backdrop */}
        <img
          src="/assets/bg-grill.jpg"
          alt="Glowing Charcoal Grill"
          className="absolute inset-0 w-full h-full object-cover object-bottom opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1009]/92 via-[#1A1009]/55 to-transparent" />

        {/* Floating Glowing Grill Sparks / Embers */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[
            { left: '54%', bottom: '12%', delay: '0s' },
            { left: '66%', bottom: '18%', delay: '1.1s' },
            { left: '78%', bottom: '10%', delay: '0.6s' },
            { left: '84%', bottom: '22%', delay: '2.0s' },
            { left: '61%', bottom: '8%', delay: '2.6s' },
          ].map((sp, idx) => (
            <span
              key={idx}
              className="animate-ember absolute w-1.5 h-2.5 rounded-full bg-[#FF9824] shadow-[0_0_12px_#FF6D00]"
              style={{ left: sp.left, bottom: sp.bottom, animationDelay: sp.delay }}
            />
          ))}
        </div>

        <div className="relative z-30 max-w-[1380px] mx-auto w-full px-4 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F2A922]">
              FLAME CRAFTED · 420°C
            </p>
            <h2 className="editorial-headline text-[50px] sm:text-[68px] xl:text-[78px] font-bold text-[#F5EDE0] uppercase">
              GRILLED TO
              <br />
              PERFECTION
            </h2>
            <p className="text-[#F5EDE0]/80 text-[15px] sm:text-[16px] leading-relaxed max-w-md">
              Our coarsely ground Ceylon black-pepper &amp; smoked paprika links are seared over glowing coconut-shell embers—locking in rich, smoky juices and crisp casing snap.
            </p>
            <div className="pt-2">
              <a
                href="#craft"
                className="inline-flex items-center justify-center bg-[#F5EDE0] hover:bg-white text-[#2B2118] text-[14px] font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg"
              >
                Read More
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 h-[300px] sm:h-[380px]" />
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: CHEESE — "MELTED INTO PLACE." (Matches frame_075 - frame_090)
      ===================================================================== */}
      <section className="relative min-h-screen w-full bg-[#332215] text-[#F5EDE0] flex items-center overflow-hidden">
        {/* Signature Dripping Melted Cheddar Top Wave Divider (Exact match to frame_075 & frame_090!) */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 w-full z-10 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 165"
            className="w-full h-[85px] sm:h-[125px] lg:h-[145px]"
            preserveAspectRatio="none"
          >
            <path
              fill="#F2A922"
              d="M0,0 L1440,0 L1440,88 C1385,88 1365,115 1330,115 C1292,115 1280,82 1235,82 C1190,82 1175,142 1142,142 C1108,142 1098,86 1045,86 C992,86 975,112 935,112 C895,112 882,78 825,78 C772,78 758,154 722,154 C688,154 676,84 618,84 C562,84 548,108 510,108 C472,108 455,76 398,76 C345,76 332,138 296,138 C260,138 248,82 192,82 C138,82 122,116 84,116 C46,116 32,84 0,84 Z"
            />
          </svg>
        </div>

        {/* Decorative Sauce Splash Droplets on Right (Matches frame_090!) */}
        <svg
          viewBox="0 0 180 260"
          className="pointer-events-none hidden md:block absolute right-[4%] bottom-[10%] w-36 h-52 z-10 opacity-90"
        >
          <path
            d="M135,28 C158,32 166,64 142,84 C118,104 92,98 84,126 C76,154 98,172 72,194 C48,214 34,192 48,168 C62,144 52,114 78,94 C104,74 112,24 135,28 Z"
            fill="#E59B18"
          />
          <circle cx="38" cy="224" r="18" fill="#F2A922" />
        </svg>

        <div className="relative z-30 max-w-[1380px] mx-auto w-full px-4 sm:px-8 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F2A922]">
              18-MONTH AGED CHEDDAR
            </p>
            <h2 className="editorial-headline text-[54px] sm:text-[72px] xl:text-[84px] font-bold text-[#F5EDE0] uppercase">
              MELTED
              <br />
              INTO
              <br />
              PLACE<span className="text-[#F2A922]">.</span>
            </h2>
            <p className="text-[#F5EDE0]/78 text-[15px] sm:text-[16px] leading-relaxed max-w-md">
              Thick-cut farmhouse cheddar meets residual grill heat,blanketing the seared sausage in velvety, golden sharpness.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <a
                href="#ingredients"
                className="inline-flex items-center justify-center border border-[#F5EDE0]/50 hover:border-[#F5EDE0] hover:bg-[#F5EDE0]/10 text-[#F5EDE0] text-[14px] font-medium px-8 py-3 rounded-full transition-all"
              >
                Read More
              </a>
              <ArrowRight className="w-5 h-5 text-[#F5EDE0]/80" />
            </div>
          </div>
          <div className="lg:col-span-7 h-[290px] sm:h-[360px]" />
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {[0, 1, 2, 3].map((d) => (
            <button
              key={d}
              onClick={() => scrollToStage(d + 1)}
              aria-label={`Jump to stage ${d + 2}`}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                d === 1 ? 'bg-[#F2A922] scale-110' : 'border border-[#F5EDE0]/50 bg-transparent'
              }`}
            />
          ))}
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: MUSTARD — "GOLDEN MUSTARD GLAZE" (Matches frame_105)
      ===================================================================== */}
      <section className="relative min-h-screen w-full bg-[#2B1C10] text-[#F5EDE0] flex items-center overflow-hidden border-t border-[#F2A922]/20">
        {/* Top Dripping Mustard Glaze Bar with Long Golden Drips (Matches frame_105!) */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 w-full z-10 leading-none">
          <svg
            viewBox="0 0 1440 190"
            className="w-full h-[95px] sm:h-[140px]"
            preserveAspectRatio="none"
          >
            <path
              fill="#F2A922"
              d="M0,0 L1440,0 L1440,62 C1370,62 1350,92 1310,92 C1270,92 1255,58 1190,58 C1130,58 1118,125 1090,125 C1062,125 1052,60 980,60 C915,60 895,95 855,95 C815,95 802,56 735,56 C695,56 688,168 664,168 C640,168 632,62 585,62 C540,62 532,135 508,135 C484,135 475,58 410,58 C345,58 330,88 285,88 C242,88 232,178 206,178 C180,178 172,62 115,62 C62,62 40,84 0,84 Z"
            />
          </svg>
        </div>

        <div className="relative z-30 max-w-[1380px] mx-auto w-full px-4 sm:px-8 pt-36 sm:pt-40 pb-16 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F2A922]">
              SPICED CEYLON CONDIMENT
            </p>
            <h2 className="editorial-headline text-[50px] sm:text-[66px] xl:text-[76px] font-bold text-[#F5EDE0] uppercase">
              GOLDEN
              <br />
              MUSTARD
              <br />
              GLAZE
            </h2>
            <p className="text-[#F5EDE0]/78 text-[15px] sm:text-[16px] leading-relaxed max-w-md">
              Stone-ground Ceylon yellow &amp; brown mustard seeds whisked with wild kithul blossom nectar and paired with crisp diced jalapeño-dill relish.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <a
                href="#ingredients"
                className="inline-flex items-center justify-center border border-[#F5EDE0]/50 hover:border-[#F5EDE0] hover:bg-[#F5EDE0]/10 text-[#F5EDE0] text-[14px] font-medium px-8 py-3 rounded-full transition-all"
              >
                Read More
              </a>
              <ArrowRight className="w-5 h-5 text-[#F5EDE0]/80" />
            </div>
          </div>
          <div className="lg:col-span-7 h-[290px] sm:h-[360px]" />
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: CAROUSEL — "LAYERED WITH FLAVOR" (Matches frame_135 - frame_150)
      ===================================================================== */}
      <section className="relative min-h-screen w-full bg-[#C9AA74] text-[#2B2118] flex items-center overflow-hidden">
        {/* Left & Right White Circle Carousel Arrows (Exact match to frame_150!) */}
        <button
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + TOPPING_SLIDES.length) % TOPPING_SLIDES.length)
          }
          className="hidden sm:flex absolute left-3 lg:left-7 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-[#FAF5EC]/95 hover:bg-white text-[#2B2118] items-center justify-center shadow-md transition active:scale-95"
          aria-label="Previous flavor layer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => setSlideIdx((prev) => (prev + 1) % TOPPING_SLIDES.length)}
          className="hidden sm:flex absolute right-3 lg:right-7 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-full bg-[#FAF5EC]/95 hover:bg-white text-[#2B2118] items-center justify-center shadow-md transition active:scale-95"
          aria-label="Next flavor layer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="relative max-w-[1300px] mx-auto w-full px-6 sm:px-16 py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="relative z-30 lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2B2118]/80">
              {activeSlide.eyebrow}
            </p>
            <h2 className="editorial-headline text-[50px] sm:text-[66px] xl:text-[74px] font-bold text-[#2B2118] uppercase">
              {activeSlide.title}
            </h2>
            <p className="text-[#2B2118]/85 text-[15px] sm:text-[16px] leading-relaxed max-w-md">
              {activeSlide.subtitle}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center justify-center bg-[#2B2118] hover:bg-[#3E2F22] text-[#F5EDE0] text-[14px] font-semibold px-8 py-3.5 rounded-full transition-all shadow-md"
              >
                Read More
              </a>
              <div className="flex sm:hidden items-center gap-2">
                <button
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + TOPPING_SLIDES.length) % TOPPING_SLIDES.length)
                  }
                  className="w-10 h-10 rounded-full bg-[#FAF5EC] flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSlideIdx((prev) => (prev + 1) % TOPPING_SLIDES.length)}
                  className="w-10 h-10 rounded-full bg-[#FAF5EC] flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Inset Rounded Ingredient Garnish Card (Sits behind floating bun z-20, matching frame_150!) */}
          <div className="relative z-10 lg:col-span-7 hidden lg:flex justify-end items-start">
            <div className="relative w-full max-w-[350px] xl:max-w-[390px] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FAF5EC]/40 bg-[#FAF5EC] -mt-44 mr-2">
              <img
                src={activeSlide.image}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = activeSlide.fallbackImage;
                }}
                alt={activeSlide.title}
                className="w-full h-[220px] xl:h-[240px] object-cover transition-all duration-500"
              />
              <div className="px-4 py-2.5 bg-[#FAF5EC] flex items-center justify-between text-[12px] font-semibold text-[#2B2118]">
                <span>{activeSlide.badge}</span>
                <span className="font-mono text-[#D95D1E]">0{slideIdx + 1} / 03</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: TEXTURE — "CRUNCH TO FINISH" (Matches frame_150 - frame_165)
      ===================================================================== */}
      <section className="relative min-h-[92vh] w-full bg-[#F3ECE0] text-[#2B2118] flex items-center overflow-hidden border-t border-[#2B2118]/10">
        <div className="relative max-w-[1380px] mx-auto w-full px-4 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="relative z-30 lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#5C4938]">
              ARTISAN TEXTURE
            </p>
            <h2 className="editorial-headline text-[52px] sm:text-[68px] xl:text-[78px] font-bold text-[#2B2118] uppercase">
              CRUNCH TO
              <br />
              FINISH
            </h2>
            <p className="text-[#4A382B] text-[15px] sm:text-[16px] leading-relaxed max-w-md">
              Finished with golden, flash-crisped Sri Lankan red shallots and toasted brioche crust—delivering an unmistakable contrast of pillowy softness and savory crunch in every bite.
            </p>
          </div>

          {/* Inset Secondary Rounded Culinary Card (Sits behind floating bun z-20, matching frame_150 & frame_165!) */}
          <div className="relative z-10 lg:col-span-7 flex justify-end lg:-mt-28">
            <div className="w-full max-w-[380px] rounded-2xl overflow-hidden shadow-xl border border-[#2B2118]/10 bg-white lg:mr-4">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/assets/card-crunch.jpg';
                }}
                alt="Crunch to Finish Stuffed Brioche"
                className="w-full h-[230px] sm:h-[260px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: PLATED GRAND FINALE — "BUILT TO CRAVE" (Matches frame_180!)
      ===================================================================== */}
      <section className="relative min-h-[calc(100vh-74px)] w-full bg-[#261911] text-[#F5EDE0] flex items-center overflow-hidden">
        {/* Roasted Walnut Table Surface in Lower Third (Matches wooden table in frame_180!) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-b from-[#4A2E1B] via-[#3B2313] to-[#24150B] border-t border-[#754B2E]/35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 54%, rgba(242,169,34,0.14) 0%, rgba(26,16,9,0.5) 62%)',
          }}
        />

        {/* Curved Arc Badge Above Landing Plate (Matches "Soft premium Serving Plate" arc in frame_180!) */}
        <div className="pointer-events-none hidden md:block absolute right-[12%] lg:right-[15%] top-[12%] w-[320px] h-[170px] z-10">
          <svg viewBox="0 0 320 170" className="w-full h-full overflow-visible">
            <defs>
              <path id="plateArcPath" d="M 28,128 A 135,115 0 0,1 288,136" />
            </defs>
            <text className="fill-[#F5EDE0]/85 text-[13px] font-medium tracking-[0.04em]">
              <textPath href="#plateArcPath" startOffset="10%">
                Warm hand-thrown Ceylon stoneware plate
              </textPath>
            </text>
          </svg>
        </div>

        {/* Ceramic Stoneware Plate + Docked Finale Bun Co-Located Together (100% Responsive Alignment!) */}
        <div className="pointer-events-none absolute inset-0 max-w-[1380px] mx-auto px-4 sm:px-8 flex items-end pb-12 sm:pb-16 lg:pb-0 lg:items-center justify-center lg:justify-end z-10">
          <div className="relative w-[320px] xs:w-[390px] sm:w-[480px] lg:w-[610px] xl:w-[670px] lg:translate-y-[8%] lg:mr-2">
            <img
              src="/assets/ceramic-plate.png"
              alt="Artisan Ceramic Serving Plate"
              className="w-full h-auto object-contain translate-y-[34%] drop-shadow-[0_26px_38px_rgba(0,0,0,0.65)]"
            />
            <img
              src="/assets/bun-complete.png"
              alt="Fully Assembled Signature Crave Brioche Dog on Plate"
              className="absolute inset-x-[4%] -top-[18%] w-[92%] h-auto object-contain drop-shadow-[0_20px_24px_rgba(18,9,3,0.62)] transition-opacity duration-150"
              style={{ opacity: dockedCrossfade }}
            />
          </div>
        </div>

        <div className="relative z-30 max-w-[1380px] mx-auto w-full px-4 sm:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#F2A922]">
              PREMIUM EXPERIENCE · PLATED FRESH
            </p>
            <h2 className="editorial-headline text-[54px] sm:text-[72px] xl:text-[84px] font-bold text-[#F5EDE0] uppercase">
              BUILT TO
              <br />
              CRAVE
            </h2>
            <p className="text-[#F5EDE0]/80 text-[15px] sm:text-[16px] leading-relaxed max-w-md">
              Assembled to order and served piping hot on hand-glazed stoneware. Order our flagship showcase creation now or explore the full Ceylon Bun Co. bakery &amp; grill menu below.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={() => addToCart(heroSignatureDog, 1)}
                className="inline-flex items-center gap-3 bg-[#F2A922] hover:bg-[#FFBA38] text-[#1F160F] text-[14px] font-bold px-7 py-3.5 rounded-full transition-all shadow-lg active:scale-95"
              >
                <span>Add Showcase Dog to Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 border border-[#F5EDE0]/50 hover:border-[#F5EDE0] text-[#F5EDE0] text-[14px] font-medium px-7 py-3.5 rounded-full transition-all"
              >
                <span>Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 h-[300px] sm:h-[380px]" />
        </div>

        {/* 5 Progress Dots at Bottom Center (Matches frame_180!) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
          {[0, 1, 2, 3, 4].map((d) => (
            <button
              key={d}
              onClick={() => scrollToStage(d + 2)}
              aria-label={`Showcase step ${d + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                d === 4 ? 'bg-[#F5EDE0] scale-110' : 'border border-[#F5EDE0]/55 bg-transparent'
              }`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
