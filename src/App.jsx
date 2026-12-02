import React from 'react';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import ScrollytellingShowcase from './components/ScrollytellingShowcase';
import MenuSection from './components/MenuSection';
import CraftAndIngredients from './components/CraftAndIngredients';
import StoryAndFooter from './components/StoryAndFooter';
import ModalsAndDrawers from './components/ModalsAndDrawers';

export default function App() {
  return (
    <ShopProvider>
      <div className="min-h-screen flex flex-col bg-[#F5EDE0] text-[#2B2118]">
        <Navbar />
        <main className="flex-1">
          {/* 7-Stage Video-Matched Scrollytelling Floating Bun Showcase */}
          <ScrollytellingShowcase />

          {/* Full Ceylon Bun Co. E-Commerce Menu & Customization */}
          <MenuSection />

          {/* Interactive 3D Layer Craft Studio & Sri Lankan Ingredient Provenance */}
          <CraftAndIngredients />

          {/* Brand Story, Colombo/Galle/Kandy Bakehouses & Editorial Footer */}
          <StoryAndFooter />
        </main>

        {/* Nav Drawer, Customization Modal, Cart/Checkout, Sign Up & Floating Chat */}
        <ModalsAndDrawers />
      </div>
    </ShopProvider>
  );
}
