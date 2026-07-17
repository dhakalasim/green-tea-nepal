import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import MapSection from "./components/MapSection.jsx";
import TeaList from "./components/TeaList.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { ActiveTeaProvider } from "./context/ActiveTeaContext.jsx";
import { useTheme } from "./hooks/useTheme.js";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <CartProvider>
      <ActiveTeaProvider>
        <Header onOpenCart={() => setCartOpen(true)} theme={theme} onToggleTheme={toggle} />
        <main>
          <Hero />
          <MapSection />
          <TeaList />
          <Footer />
        </main>
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </ActiveTeaProvider>
    </CartProvider>
  );
}
