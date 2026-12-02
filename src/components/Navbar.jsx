import React from 'react';
import { Menu, ShoppingBag, Sparkles, User } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function Navbar() {
  const {
    cartCount,
    setIsCartOpen,
    setIsNavDrawerOpen,
    setIsAuthModalOpen,
    user,
    currency,
    setCurrency,
  } = useShop();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F5EDE0]/95 backdrop-blur-md border-b border-[#2B2118]/15 transition-all">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-[74px] flex items-center justify-between gap-4">
        {/* Left: Stacked Editorial Brand Wordmark + Divider + Hamburger Menu (Exact match to video) */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="#top"
            className="group flex flex-col leading-[0.88] tracking-tight font-display font-bold text-[#2B2118] select-none"
          >
            <span className="text-[20px] sm:text-[22px] uppercase tracking-[-0.02em] group-hover:text-[#D95D1E] transition-colors">
              CEYLON
            </span>
            <span className="text-[20px] sm:text-[22px] uppercase tracking-[-0.02em] flex items-center gap-1">
              BUN CO<span className="text-[#F2A922]">.</span>
            </span>
          </a>

          <div className="h-7 w-[1px] bg-[#2B2118]/20 hidden xs:block" />

          <button
            onClick={() => setIsNavDrawerOpen(true)}
            className="flex items-center gap-2.5 text-[14px] font-medium text-[#2B2118] hover:text-[#D95D1E] transition-colors py-1.5 px-2 rounded-lg hover:bg-[#2B2118]/5"
            aria-label="Open navigation drawer"
          >
            <Menu className="w-4 h-4 stroke-[2.2]" />
            <span>Menu</span>
          </button>
        </div>

        {/* Center/Right Navigation Links + Currency Switch + Cart + Sign Up Pill */}
        <div className="flex items-center gap-3 sm:gap-7">
          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#2B2118]/85">
            <a href="#menu" className="hover:text-[#2B2118] hover:underline underline-offset-4 transition-all">
              Menu
            </a>
            <a href="#craft" className="hover:text-[#2B2118] hover:underline underline-offset-4 transition-all">
              Craft
            </a>
            <a href="#ingredients" className="hover:text-[#2B2118] hover:underline underline-offset-4 transition-all">
              Ingredients
            </a>
            <a href="#story" className="hover:text-[#2B2118] hover:underline underline-offset-4 transition-all">
              Story
            </a>
          </nav>

          {/* Currency Toggle (LKR / USD) */}
          <button
            onClick={() => setCurrency(currency === 'LKR' ? 'USD' : 'LKR')}
            className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wider uppercase border border-[#2B2118]/20 text-[#2B2118]/80 hover:bg-[#2B2118]/5 transition"
            title="Switch display currency"
          >
            {currency === 'LKR' ? 'LKR · Rs' : 'USD · $'}
          </button>

          {/* Shopping Bag Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center justify-center w-10 h-10 rounded-full border border-[#2B2118]/20 text-[#2B2118] hover:bg-[#2B2118] hover:text-[#F5EDE0] transition-colors"
            aria-label="Open order bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#F2A922] text-[#1F160F] text-[11px] font-bold flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* Dark Espresso Pill CTA ('Sign Up' from video, or Member badge) */}
          {user ? (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#2B2118] hover:bg-[#3E2F22] text-[#F5EDE0] text-[13px] font-semibold px-4 sm:px-5 py-2.5 rounded-full transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F2A922]" />
              <span className="max-w-[100px] truncate">{user.name}</span>
            </button>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#2B2118] hover:bg-[#3E2F22] text-[#F5EDE0] text-[13px] sm:text-[14px] font-semibold px-5 sm:px-6 py-2.5 rounded-full transition-all shadow-sm active:scale-95"
            >
              <span>Sign Up</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
