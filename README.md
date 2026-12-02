# Ceylon Bun Co. — Scrollytelling UI/UX & Interactive Bakery Experience

An editorial, motion-driven web experience for **Ceylon Bun Co.**—blending 24-hour French brioche craft with bold Sri Lankan culinary flavors. Designed and engineered as a **UI/UX Design & Interactive Frontend Showcase**.

---

## ✨ UI/UX Design Highlights

1. **7-Stage Scroll-Driven Product Assembly (Scrollytelling)**
   - A `requestAnimationFrame`-driven progressive scroll timeline guides visitors from an open butter-toasted split-top brioche bun (`BUILT TO CRAVE.`) through coconut-ember grilling (`GRILLED TO PERFECTION`), dripping aged cheddar (`MELTED INTO PLACE.`), pouring Ceylon honey-mustard (`GOLDEN MUSTARD GLAZE`), interactive topping slides (`LAYERED WITH FLAVOR`), crispy Jaffna shallots (`CRUNCH TO FINISH`), and final docking onto a hand-thrown stoneware plate.
2. **True Multi-Layer Depth Occlusion**
   - Separate foreground/background RGBA cutouts (`bun-base`, `sausage-fitted`, `bun-front-lip`, `cheddar-melt`, `mustard-relish`, `crispy-onions`) allow ingredients to physically tuck *inside* the split brioche pocket during scroll.
3. **Editorial Typography & Sensory Color System**
   - High-contrast display serif (**Playfair Display**) paired with condensed grotesque branding (**Oswald**), clean geometric UI copy (**Plus Jakarta Sans**), and technical micro-labels (**Space Grotesk**) across warm bakery cream (`#F5EDE0`), roasted espresso (`#2B2118`), and molten cheddar amber (`#F2A922`).
4. **Interactive 3D Anatomy Studio (`#craft`)**
   - Explode or assemble all 5 signature layers in real time and toggle individual ingredients before adding custom builds directly to the bag.
5. **Complete E-Commerce UX Flow**
   - Category filtering, instant search, `LKR / USD` currency switcher, chef add-on customization modal, slide-out order drawer (Hot Delivery vs. Flagship Pickup), loyalty club sign-up, and live craving-pairing concierge chat.

---

## 🛠 Tech Stack

- **Frontend**: React 18, Vite 6
- **Styling & Typography**: Tailwind CSS + Custom Editorial Motion CSS
- **Icons**: Lucide React
- **Deployment**: Configured for zero-config CI/CD on **Netlify** (`netlify.toml`)

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## 🌐 Deploy to Netlify

1. Push this repository to **GitHub**.
2. In **Netlify**, select **Add new project → Import an existing project → GitHub** and choose your repository.
3. Netlify automatically detects `netlify.toml` (`npm run build` → `dist/` with SPA routing enabled).
