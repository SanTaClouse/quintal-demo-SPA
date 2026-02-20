import { useState, useMemo, useCallback } from 'react';
import { ShoppingBag, Search, Leaf, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './data/products';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // ── Lógica del carrito ──────────────────────────────────────────
  const handleAddToCart = useCallback(({ product, gramaje, unitPrice }) => {
    const key = `${product.id}-${gramaje.label}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { key, product, gramaje, unitPrice, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const handleUpdateQty = useCallback((key, delta) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const handleRemove = useCallback((key) => {
    setCartItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const cartCount = cartItems.reduce((acc, i) => acc + i.qty, 0);

  // ── Filtrado de productos ────────────────────────────────────────
  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = searchQuery.trim() === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.detail.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-cream-50">
      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-cream-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-olive-600 flex items-center justify-center">
              <Leaf size={16} className="text-white" strokeWidth={2} />
            </div>
            <div className="leading-none">
              <span className="font-bold text-wood-800 text-lg tracking-tight">Quintal</span>
              <span className="hidden sm:block text-[10px] text-wood-400 font-medium tracking-widest uppercase -mt-0.5">
                Frutos Secos Premium
              </span>
            </div>
          </div>

          {/* Barra de búsqueda */}
          <div className="relative flex-1 max-w-xs hidden sm:block">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-wood-300"
            />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-cream-100 border border-cream-200 text-sm text-wood-700 placeholder:text-wood-300 focus:outline-none focus:ring-2 focus:ring-olive-300 focus:border-olive-400 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-wood-300 hover:text-wood-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Carrito */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 bg-wood-700 hover:bg-wood-600 active:scale-95 text-white px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 flex-shrink-0"
          >
            <ShoppingBag size={18} />
            <span className="hidden sm:inline">Mi Pedido</span>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="badge-bounce absolute -top-2 -right-2 bg-[#25D366] text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1 shadow"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Búsqueda móvil */}
        <div className="sm:hidden px-4 pb-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-wood-300" />
            <input
              type="text"
              placeholder="Buscar producto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-cream-100 border border-cream-200 text-sm text-wood-700 placeholder:text-wood-300 focus:outline-none focus:ring-2 focus:ring-olive-300 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-wood-300 hover:text-wood-600"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── HERO ───────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-wood-700 via-wood-600 to-olive-700 text-white">
        {/* Patrón decorativo */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px),
              radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px),
              radial-gradient(circle at 60% 80%, #fff 1px, transparent 1px)`,
            backgroundSize: '60px 60px, 80px 80px, 50px 50px',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center">
          <p className="text-olive-200 text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            Distribuidora mayorista · Buenos Aires
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
            Frutos Secos <br className="sm:hidden" />
            <span className="text-cream-200">de Primera Calidad</span>
          </h1>
          <p className="text-cream-300 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Seleccionamos los mejores productos para tu negocio o consumo personal.
            Elegí, armá tu pedido y envialo directo por WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-cream-400">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-olive-400 rounded-full" />
              Stock permanente
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-olive-400 rounded-full" />
              Precios de lista sin IVA
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-olive-400 rounded-full" />
              Entrega coordinada
            </span>
          </div>
        </div>
      </section>

      {/* ── FILTROS DE CATEGORÍA ────────────────────────────────────── */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-sm border-b border-cream-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${activeCategory === cat.id
                    ? 'bg-wood-700 text-white shadow-sm'
                    : 'bg-cream-100 text-wood-500 hover:bg-cream-200 hover:text-wood-700'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CATÁLOGO ────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Contador de resultados */}
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-wood-700 font-semibold text-base">
            {activeCategory === 'all'
              ? 'Todos los productos'
              : CATEGORIES.find((c) => c.id === activeCategory)?.label}
          </h2>
          <span className="text-wood-300 text-xs">
            {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-wood-400 font-medium">No se encontraron productos</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="mt-3 text-olive-600 text-sm hover:underline"
            >
              Ver todos los productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filtered.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={handleAddToCart}
                animDelay={Math.min(idx * 40, 320)}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── FOOTER ─────────────────────────────────────────────────── */}
      <footer className="border-t border-cream-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-olive-600 flex items-center justify-center">
              <Leaf size={12} className="text-white" />
            </div>
            <span className="font-bold text-wood-700">Quintal</span>
          </div>
          <p className="text-wood-400 text-xs">ventas@quintal.com.ar · (011) 1122-444079</p>
          <p className="text-wood-300 text-[10px] mt-2">
            Los precios no incluyen IVA y pueden variar. Consulte disponibilidad de stock.
          </p>
        </div>
      </footer>

      {/* ── CARRITO FLOTANTE (mobile) ────────────────────────────────── */}
      {cartCount > 0 && !cartOpen && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-4 sm:hidden z-30 flex items-center gap-2 bg-wood-700 text-white px-5 py-3 rounded-2xl shadow-xl shadow-wood-900/30 font-semibold text-sm"
        >
          <ShoppingBag size={18} />
          Ver pedido ({cartCount})
        </button>
      )}

      {/* ── SIDEBAR DEL CARRITO ─────────────────────────────────────── */}
      {cartOpen && (
        <CartSidebar
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
        />
      )}
    </div>
  );
}
