import React, { useState, useMemo } from 'react';
import { Flame, Plus, Search, SlidersHorizontal, Star, Clock } from 'lucide-react';
import { CATEGORIES, MENU_PRODUCTS } from '../data/menuData';
import { useShop } from '../context/ShopContext';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { formatPrice, addToCart, setSelectedProduct, currency, setCurrency } = useShop();

  const filteredProducts = useMemo(() => {
    return MENU_PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="py-24 bg-[#F5EDE0] border-t border-[#2B2118]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8">
        {/* Section Header — Directly continues the "PREMIUM SERVING" peek at the end of the video! */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-[#D95D1E] mb-3">
              PREMIUM SERVING · BAKED &amp; GRILLED FRESH
            </p>
            <h2 className="editorial-headline text-[44px] sm:text-[62px] font-bold text-[#2B2118] uppercase">
              THE CEYLON BUN MENU
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Live Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#5C4938] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search buns, crab, seeni..."
                className="w-full sm:w-[260px] pl-10 pr-4 py-2.5 rounded-full bg-[#FAF5EC] border border-[#2B2118]/20 text-[14px] text-[#2B2118] placeholder-[#5C4938]/65 focus:outline-none focus:border-[#2B2118]"
              />
            </div>

            {/* Currency Switcher */}
            <div className="inline-flex rounded-full p-1 bg-[#EADAC3] border border-[#2B2118]/15 self-start">
              {['LKR', 'USD'].map((cur) => (
                <button
                  key={cur}
                  onClick={() => setCurrency(cur)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-mono font-semibold transition ${
                    currency === cur
                      ? 'bg-[#2B2118] text-[#F5EDE0] shadow-sm'
                      : 'text-[#2B2118]/75 hover:text-[#2B2118]'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-semibold transition-all ${
                  isActive
                    ? 'bg-[#2B2118] text-[#F5EDE0] shadow-md'
                    : 'bg-[#FAF5EC] text-[#2B2118] border border-[#2B2118]/15 hover:border-[#2B2118]/45'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                    isActive ? 'bg-[#F2A922] text-[#1F160F]' : 'bg-[#EADAC3] text-[#2B2118]/80'
                  }`}
                >
                  {cat.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#FAF5EC] rounded-3xl border border-[#2B2118]/10">
            <p className="font-serif text-2xl text-[#2B2118] mb-2">No matching creations found</p>
            <p className="text-[#5C4938] text-sm mb-5">
              Try clearing your search filter or exploring all bakery categories.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-full bg-[#2B2118] text-[#F5EDE0] text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((item) => (
              <article
                key={item._id}
                className="group bg-[#FAF5EC] rounded-3xl overflow-hidden border border-[#2B2118]/12 hover:border-[#2B2118]/35 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col"
              >
                {/* Image Header */}
                <div
                  onClick={() => setSelectedProduct(item)}
                  className="relative h-[240px] overflow-hidden bg-[#2B1D14] cursor-pointer"
                >
                  <img
                    src={item.image}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = item.fallbackImage || '/assets/hero-plated-card.jpg';
                    }}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                    {item.tag && (
                      <span className="px-3 py-1 rounded-full bg-[#2B2118]/90 backdrop-blur-sm text-[#F5EDE0] text-[11px] font-mono uppercase tracking-wider font-semibold">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-[#FAF5EC]/95 text-[#2B2118] text-[12px] font-semibold flex items-center gap-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-[#F2A922] text-[#F2A922]" />
                    <span>{item.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[12px] text-[#5C4938] font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {item.prepTime} · {item.calories}
                      </span>
                      {item.spiceLevel > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[#D95D1E]" title="Spice level">
                          {Array.from({ length: item.spiceLevel }).map((_, idx) => (
                            <Flame key={idx} className="w-3.5 h-3.5 fill-[#D95D1E]" />
                          ))}
                        </span>
                      )}
                    </div>

                    <h3
                      onClick={() => setSelectedProduct(item)}
                      className="font-serif text-[22px] font-bold text-[#2B2118] leading-snug cursor-pointer group-hover:text-[#D95D1E] transition-colors"
                    >
                      {item.name}
                    </h3>

                    <p className="text-[14px] text-[#5C4938] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Price & Actions */}
                  <div className="pt-3 border-t border-[#2B2118]/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] font-mono uppercase tracking-wider text-[#5C4938]">
                        Price
                      </span>
                      <span className="text-[20px] font-bold text-[#2B2118]">
                        {formatPrice(item.priceUSD, item.priceLKR)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedProduct(item)}
                        className="p-2.5 rounded-full border border-[#2B2118]/20 text-[#2B2118] hover:bg-[#EADAC3] transition"
                        title="Customize toppings"
                        aria-label={`Customize ${item.name}`}
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => addToCart(item, 1)}
                        className="inline-flex items-center gap-1.5 bg-[#2B2118] hover:bg-[#D95D1E] text-[#F5EDE0] text-[13px] font-semibold px-4 py-2.5 rounded-full transition-colors shadow-sm active:scale-95"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
