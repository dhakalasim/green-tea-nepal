import { useCart } from "../context/CartContext.jsx";

export default function Header({ onOpenCart, theme, onToggleTheme }) {
  const { count } = useCart();
  return (
    <header className="site">
      <div className="wrap">
        <div className="mark">
          Nepal Chiya <span className="dot">·</span> Green
        </div>
        <nav className="site-nav">
          <a href="#map">Map</a>
          <a href="#teas">The Teas</a>
          <a href="#sourcing">Sourcing</a>
          <button
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? "☀︎" : "☾"}
          </button>
          <button className="cart-btn" onClick={onOpenCart} aria-haspopup="dialog">
            Queue
            <span className="cart-count">{count}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
