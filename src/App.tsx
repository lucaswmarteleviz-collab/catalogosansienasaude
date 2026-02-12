import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Search,
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ExternalLink,
  Shield,
  Droplets,
  Bug,
  Sparkles,
  ChevronDown,
  AlertTriangle,
  Info,
  Ruler,
  Weight,
  Layers,
  Phone,
  ArrowRight,
  Check,
  Store,
  Package,
  Eye,
  Bed,
  Award,
  ThumbsUp,
} from 'lucide-react';
import { products, type Product } from './data/products';

// ─── Types ───────────────────────────────────────────────────────────────────
interface CartItem {
  product: Product;
  quantity: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const formatCurrency = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const WHATSAPP_NUMBER = '5541988515617';
const WHATSAPP_DISPLAY = '(41) 98851-5617';
const ML_LINK =
  'https://lista.mercadolivre.com.br/_CustId_3018426559?item_id=MLB6194892056&category_id=MLB33436&seller_id=3018426559&client=recoview-selleritems&recos_listing=true#origin=upp&component=sellerData&typeSeller=classic';

// ─── App ─────────────────────────────────────────────────────────────────────
export function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [densityFilter, setDensityFilter] = useState<'all' | 'D28' | 'D33'>('all');
  const [weightFilter, setWeightFilter] = useState<'all' | '80' | '100' | '120'>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'low' | 'mid' | 'high'>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Cart operations
  const addToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const totalItems = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
  const totalPrice = useMemo(
    () => cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [cart]
  );

  const isMinimumMet = totalItems >= 5;

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (densityFilter !== 'all' && p.density !== densityFilter) return false;
      if (weightFilter !== 'all') {
        const w = Number(weightFilter);
        if (w === 80 && p.maxWeight > 80) return false;
        if (w === 100 && (p.maxWeight < 90 || p.maxWeight > 100)) return false;
        if (w === 120 && p.maxWeight < 110) return false;
      }
      if (priceFilter !== 'all') {
        if (priceFilter === 'low' && p.price > 230) return false;
        if (priceFilter === 'mid' && (p.price < 230 || p.price > 280)) return false;
        if (priceFilter === 'high' && p.price < 280) return false;
      }
      return true;
    });
  }, [searchQuery, densityFilter, weightFilter, priceFilter]);

  // WhatsApp
  const sendWhatsApp = useCallback(() => {
    const lines = cart.map(
      (i) =>
        `• ${i.product.name} — Qtd: ${i.quantity} — ${formatCurrency(i.product.price * i.quantity)}`
    );
    const msg = `Olá! Gostaria de solicitar uma cotação:\n\n${lines.join('\n')}\n\n*Total Estimado: ${formatCurrency(totalPrice)}*\n*Itens: ${totalItems} unidades*\n\nAguardo retorno. Obrigado!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  }, [cart, totalPrice, totalItems]);

  const getProductInCart = useCallback(
    (productId: string) => cart.find((i) => i.product.id === productId),
    [cart]
  );

  // Group products by density
  const d28Products = useMemo(() => filteredProducts.filter((p) => p.density === 'D28'), [filteredProducts]);
  const d33Products = useMemo(() => filteredProducts.filter((p) => p.density === 'D33'), [filteredProducts]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo Area */}
          <div className="flex items-center gap-3">
            <img
              src="/sansiena-saude-logo.png"
              alt="Sansiena Saúde"
              className="h-10 w-auto"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const fallback = document.getElementById('logo-fallback');
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div id="logo-fallback" className="items-center gap-2" style={{ display: 'none' }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-200">
                <Plus className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold leading-tight text-slate-900">Sansiena</h1>
                <p className="-mt-0.5 text-[11px] font-semibold uppercase tracking-widest text-blue-600">
                  Saúde
                </p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={ML_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-full bg-yellow-400 px-3 py-1.5 text-xs font-bold text-slate-900 transition-all hover:bg-yellow-500 hover:shadow-md sm:px-4 sm:py-2 sm:text-sm"
            >
              <Store className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Mercado Livre</span>
              <span className="sm:hidden">ML</span>
              <ExternalLink className="h-3 w-3" />
            </a>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-slate-800 hover:shadow-lg sm:px-4 sm:py-2 sm:text-sm"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Cotação</span>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] font-bold text-white"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero Section ───────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
              Excelência em{' '}
              <span className="bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
                Colchões Hospitalares
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
              Qualidade certificada, conforto e durabilidade para ambientes hospitalares.
              Capa impermeável Bagum, anti-ácaro e anti-fungo. Dimensão padrão 1,88m × 0,88m.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-blue-900/30 transition-all hover:bg-blue-400 hover:shadow-blue-500/30"
              >
                Ver Catálogo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de mais informações sobre os colchões hospitalares.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Sobre o Produto ────────────────────────────────────────────────── */}
      <section className="border-b border-slate-200 bg-white" id="sobre">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Bed className="h-3.5 w-3.5" />
              Sobre o Produto
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl lg:text-4xl">
              Colchões Hospitalares de Alta Performance
            </h3>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-500 sm:text-lg">
              Nossos colchões hospitalares são desenvolvidos para oferecer o máximo de conforto e segurança
              em ambientes clínicos. Fabricados com espuma de poliuretano de alta qualidade nas densidades
              D28 e D33, proporcionam suporte ergonômico adequado para pacientes em diferentes condições.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Droplets,
                title: 'Capa Impermeável',
                desc: 'Revestimento em tecido Bagum impermeável que impede a penetração de líquidos, facilitando a limpeza e garantindo higiene total.',
                bgIcon: 'bg-blue-100 text-blue-600',
              },
              {
                icon: Bug,
                title: 'Anti-ácaro e Anti-fungo',
                desc: 'Tratamento especial que inibe a proliferação de ácaros e fungos, ideal para pacientes alérgicos e ambientes hospitalares.',
                bgIcon: 'bg-sky-100 text-sky-600',
              },
              {
                icon: Shield,
                title: 'Alta Durabilidade',
                desc: 'Espuma de poliuretano certificada com excelente resiliência. Mantém suas propriedades mesmo após uso prolongado e contínuo.',
                bgIcon: 'bg-slate-200 text-slate-700',
              },
              {
                icon: Sparkles,
                title: 'Fácil Higienização',
                desc: 'A capa pode ser limpa com facilidade utilizando pano úmido e produtos hospitalares, sem comprometer o material.',
                bgIcon: 'bg-blue-100 text-blue-600',
              },
            ].map((f, idx) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl border border-slate-100 bg-slate-50/50 p-6 transition-all hover:border-blue-200 hover:shadow-md"
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${f.bgIcon}`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">{f.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Extra info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3"
          >
            {[
              {
                icon: Ruler,
                title: 'Dimensão Padrão',
                value: '1,88m × 0,88m',
                desc: 'Compatível com camas hospitalares padrão',
              },
              {
                icon: Award,
                title: 'Densidades Disponíveis',
                value: 'D28 e D33',
                desc: 'Suportam de 80kg até 120kg',
              },
              {
                icon: ThumbsUp,
                title: 'Alturas Variadas',
                value: '10cm a 15cm',
                desc: 'Escolha ideal para cada necessidade',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-blue-100 bg-blue-50/50 p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold text-slate-900">{item.value}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Catalog Section ────────────────────────────────────────────────── */}
      <section id="catalogo" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Toolbar */}
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Tabela de Preços
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {filteredProducts.length} modelo{filteredProducts.length !== 1 && 's'} disponíve
                {filteredProducts.length !== 1 ? 'is' : 'l'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar modelo..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
                />
              </div>

              {/* Filter toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium shadow-sm transition-all ${
                  showFilters
                    ? 'border-blue-200 bg-blue-50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Layers className="h-4 w-4" />
                Filtros
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showFilters ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {/* Density */}
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Densidade
                      </label>
                      <div className="flex gap-2">
                        {(['all', 'D28', 'D33'] as const).map((d) => (
                          <button
                            key={d}
                            onClick={() => setDensityFilter(d)}
                            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
                              densityFilter === d
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {d === 'all' ? 'Todas' : d}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Weight */}
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Capacidade
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            ['all', 'Todas'],
                            ['80', '≤ 80kg'],
                            ['100', '90-100kg'],
                            ['120', '110-120kg'],
                          ] as const
                        ).map(([val, label]) => (
                          <button
                            key={val}
                            onClick={() => setWeightFilter(val as typeof weightFilter)}
                            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
                              weightFilter === val
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Faixa de Preço
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            ['all', 'Todas'],
                            ['low', '< R$230'],
                            ['mid', 'R$230-R$280'],
                            ['high', '> R$280'],
                          ] as const
                        ).map(([val, label]) => (
                          <button
                            key={val}
                            onClick={() => setPriceFilter(val as typeof priceFilter)}
                            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
                              priceFilter === val
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Wholesale banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex items-center gap-3 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100/50 p-4 sm:p-5"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-blue-900">Atacado — Acima de 15 unidades</p>
            <p className="text-xs text-blue-700">
              Preço sob consulta. Entre em contato pelo WhatsApp {WHATSAPP_DISPLAY} para condições especiais.
            </p>
          </div>
        </motion.div>

        {/* ── Product Tables ─────────────────────────────────────────────── */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <Search className="mx-auto mb-4 h-12 w-12 text-slate-300" />
            <p className="text-lg font-semibold text-slate-400">Nenhum produto encontrado</p>
            <p className="text-sm text-slate-400">Tente ajustar os filtros ou a busca.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* D28 Table */}
            {d28Products.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-bold text-white">
                    D28
                  </span>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Linha D28 — Densidade Padrão</h4>
                    <p className="text-xs text-slate-500">Ideal para pacientes de até 100kg</p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  {/* Table Header */}
                  <div className="hidden border-b border-slate-100 bg-slate-50 px-6 py-3 sm:grid sm:grid-cols-12 sm:gap-4">
                    <div className="col-span-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Modelo
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Altura
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Peso Máx.
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Preço Unit.
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Ações
                    </div>
                  </div>

                  {/* Table Rows */}
                  {d28Products.map((product, idx) => {
                    const inCart = getProductInCart(product.id);
                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`group px-6 py-4 transition-colors hover:bg-blue-50/50 ${
                          idx !== d28Products.length - 1 ? 'border-b border-slate-100' : ''
                        }`}
                      >
                        {/* Desktop Row */}
                        <div className="hidden sm:grid sm:grid-cols-12 sm:items-center sm:gap-4">
                          <div className="col-span-4">
                            <p className="text-sm font-bold text-slate-900">{product.name}</p>
                            <p className="text-[11px] text-slate-400">Ref: {product.ref} · {product.dimensions}</p>
                          </div>
                          <div className="col-span-2 text-center">
                            <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                              {product.height}cm
                            </span>
                          </div>
                          <div className="col-span-2 text-center">
                            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                              <Weight className="h-3 w-3" />
                              {product.maxWeight}kg
                            </span>
                          </div>
                          <div className="col-span-2 text-center">
                            <p className="text-base font-extrabold text-slate-900">
                              {formatCurrency(product.price)}
                            </p>
                          </div>
                          <div className="col-span-2 flex items-center justify-center gap-2">
                            <button
                              onClick={() => setDetailProduct(product)}
                              className="flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-100"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Ver
                            </button>
                            {inCart ? (
                              <div className="flex items-center gap-0.5 rounded-lg bg-blue-50 p-0.5">
                                <button
                                  onClick={() => updateQuantity(product.id, -1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-5 text-center text-xs font-bold text-blue-800">
                                  {inCart.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(product.id, 1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(product)}
                                className="flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-500 active:scale-95"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Cotar
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Mobile Row */}
                        <div className="sm:hidden">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-bold text-slate-900">{product.name}</p>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                Ref: {product.ref} · {product.dimensions}
                              </p>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                                  {product.height}cm
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                                  <Weight className="h-2.5 w-2.5" />
                                  {product.maxWeight}kg
                                </span>
                              </div>
                            </div>
                            <p className="text-lg font-extrabold text-slate-900">
                              {formatCurrency(product.price)}
                            </p>
                          </div>
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              onClick={() => setDetailProduct(product)}
                              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-100"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Detalhes
                            </button>
                            {inCart ? (
                              <div className="flex items-center gap-0.5 rounded-lg bg-blue-50 p-0.5">
                                <button
                                  onClick={() => updateQuantity(product.id, -1)}
                                  className="flex h-8 w-8 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-6 text-center text-sm font-bold text-blue-800">
                                  {inCart.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(product.id, 1)}
                                  className="flex h-8 w-8 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(product)}
                                className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-500 active:scale-95"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Adicionar
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* D33 Table */}
            {d33Products.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-bold text-white">
                    D33
                  </span>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Linha D33 — Densidade Superior</h4>
                    <p className="text-xs text-slate-500">Maior suporte, para pacientes de até 120kg</p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  {/* Table Header */}
                  <div className="hidden border-b border-slate-100 bg-slate-50 px-6 py-3 sm:grid sm:grid-cols-12 sm:gap-4">
                    <div className="col-span-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Modelo
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Altura
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Peso Máx.
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Preço Unit.
                    </div>
                    <div className="col-span-2 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
                      Ações
                    </div>
                  </div>

                  {/* Table Rows */}
                  {d33Products.map((product, idx) => {
                    const inCart = getProductInCart(product.id);
                    return (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`group px-6 py-4 transition-colors hover:bg-blue-50/50 ${
                          idx !== d33Products.length - 1 ? 'border-b border-slate-100' : ''
                        }`}
                      >
                        {/* Desktop Row */}
                        <div className="hidden sm:grid sm:grid-cols-12 sm:items-center sm:gap-4">
                          <div className="col-span-4">
                            <p className="text-sm font-bold text-slate-900">{product.name}</p>
                            <p className="text-[11px] text-slate-400">Ref: {product.ref} · {product.dimensions}</p>
                          </div>
                          <div className="col-span-2 text-center">
                            <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                              {product.height}cm
                            </span>
                          </div>
                          <div className="col-span-2 text-center">
                            <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                              <Weight className="h-3 w-3" />
                              {product.maxWeight}kg
                            </span>
                          </div>
                          <div className="col-span-2 text-center">
                            <p className="text-base font-extrabold text-slate-900">
                              {formatCurrency(product.price)}
                            </p>
                          </div>
                          <div className="col-span-2 flex items-center justify-center gap-2">
                            <button
                              onClick={() => setDetailProduct(product)}
                              className="flex h-9 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-100"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Ver
                            </button>
                            {inCart ? (
                              <div className="flex items-center gap-0.5 rounded-lg bg-blue-50 p-0.5">
                                <button
                                  onClick={() => updateQuantity(product.id, -1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-5 text-center text-xs font-bold text-blue-800">
                                  {inCart.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(product.id, 1)}
                                  className="flex h-7 w-7 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(product)}
                                className="flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-500 active:scale-95"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Cotar
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Mobile Row */}
                        <div className="sm:hidden">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-bold text-slate-900">{product.name}</p>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                Ref: {product.ref} · {product.dimensions}
                              </p>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                                  {product.height}cm
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                                  <Weight className="h-2.5 w-2.5" />
                                  {product.maxWeight}kg
                                </span>
                              </div>
                            </div>
                            <p className="text-lg font-extrabold text-slate-900">
                              {formatCurrency(product.price)}
                            </p>
                          </div>
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              onClick={() => setDetailProduct(product)}
                              className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-100"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Detalhes
                            </button>
                            {inCart ? (
                              <div className="flex items-center gap-0.5 rounded-lg bg-blue-50 p-0.5">
                                <button
                                  onClick={() => updateQuantity(product.id, -1)}
                                  className="flex h-8 w-8 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-6 text-center text-sm font-bold text-blue-800">
                                  {inCart.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(product.id, 1)}
                                  className="flex h-8 w-8 items-center justify-center rounded-md text-blue-700 transition-colors hover:bg-blue-100"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(product)}
                                className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-500 active:scale-95"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Adicionar
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </section>

      {/* ── CTA WhatsApp Section ───────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="flex-1">
              <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                Precisa de ajuda para escolher?
              </h3>
              <p className="mt-2 text-base text-blue-100">
                Nossa equipe está pronta para ajudar. Tire suas dúvidas e solicite um orçamento personalizado pelo WhatsApp {WHATSAPP_DISPLAY}.
              </p>
            </div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Preciso de ajuda para escolher o colchão hospitalar ideal.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700 shadow-lg transition-all hover:bg-blue-50 hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/sansiena-saude-logo.png"
                alt="Sansiena Saúde"
                className="h-8 w-auto"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = document.getElementById('footer-logo-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div id="footer-logo-fallback" className="items-center gap-2" style={{ display: 'none' }}>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                  <Plus className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-bold text-slate-900">Sansiena Saúde</span>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-xs text-slate-500">
                WhatsApp: {WHATSAPP_DISPLAY}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                © {new Date().getFullYear()} Sansiena Saúde. Todos os direitos reservados. Preços
                sujeitos a alteração sem aviso prévio.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Product Detail Modal ───────────────────────────────────────────── */}
      <AnimatePresence>
        {detailProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onClick={() => setDetailProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setDetailProduct(null)}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Header */}
              <div className="mb-6">
                <span
                  className={`mb-3 inline-flex items-center rounded-lg px-3 py-1 text-xs font-bold ${
                    detailProduct.density === 'D33'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {detailProduct.density} • {detailProduct.height}cm
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {detailProduct.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">Ref: {detailProduct.ref}</p>
              </div>

              {/* Description */}
              <div className="mb-6 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-sm leading-relaxed text-slate-600">
                  Colchão hospitalar com espuma de poliuretano densidade {detailProduct.density},{' '}
                  altura de {detailProduct.height}cm. Revestido com capa em tecido Bagum impermeável,
                  oferecendo proteção total contra líquidos. Indicado para pacientes de até{' '}
                  {detailProduct.maxWeight}kg.
                </p>
              </div>

              {/* Tech specs */}
              <div className="mb-6 space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Ficha Técnica
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Dimensões
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {detailProduct.dimensions}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Altura
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {detailProduct.height}cm
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Densidade
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {detailProduct.density}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Peso Máximo
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {detailProduct.maxWeight}kg
                    </p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                  Características
                </h4>
                <div className="space-y-2">
                  {detailProduct.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100">
                        <Check className="h-3 w-3 text-blue-600" />
                      </div>
                      <span className="text-sm text-slate-700">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price + CTA */}
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                <div>
                  <p className="text-xs text-slate-500">Valor unitário</p>
                  <p className="text-2xl font-extrabold text-slate-900">
                    {formatCurrency(detailProduct.price)}
                  </p>
                </div>
                <button
                  onClick={() => {
                    addToCart(detailProduct);
                    setDetailProduct(null);
                  }}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-500 active:scale-95"
                >
                  <Plus className="h-4 w-4" />
                  Adicionar à Cotação
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Cart Drawer ────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900">
                    <ShoppingCart className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Carrinho de Cotação</h3>
                    <p className="text-xs text-slate-500">
                      {totalItems} {totalItems === 1 ? 'item' : 'itens'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Minimum Alert */}
              {cart.length > 0 && !isMinimumMet && (
                <div className="mx-6 mt-4 flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                  <p className="text-xs font-medium text-amber-800">
                    Pedido mínimo: <span className="font-bold">5 itens</span>. Faltam{' '}
                    {5 - totalItems} para atingir.
                  </p>
                </div>
              )}

              {totalItems > 15 && (
                <div className="mx-6 mt-4 flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
                  <Info className="h-4 w-4 shrink-0 text-blue-600" />
                  <p className="text-xs font-medium text-blue-800">
                    Acima de 15 unidades: <span className="font-bold">preço sob consulta</span>.
                  </p>
                </div>
              )}

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                      <ShoppingCart className="h-7 w-7 text-slate-300" />
                    </div>
                    <p className="text-sm font-semibold text-slate-400">
                      Seu carrinho está vazio
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Adicione produtos para solicitar uma cotação
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="rounded-xl border border-slate-100 bg-slate-50/50 p-4"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                                  item.product.density === 'D33'
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-slate-200 text-slate-700'
                                }`}
                              >
                                {item.product.density}
                              </span>
                              <span className="text-[10px] font-medium text-slate-400">
                                {item.product.ref}
                              </span>
                            </div>
                            <p className="mt-1 text-sm font-bold text-slate-900">
                              {item.product.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {formatCurrency(item.product.price)} / un
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-lg bg-white p-0.5 shadow-sm">
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:bg-slate-100"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-slate-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:bg-slate-100"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-slate-900">
                            {formatCurrency(item.product.price * item.quantity)}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="border-t border-slate-100 px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-500">Total Estimado</span>
                    <span className="text-xl font-extrabold text-slate-900">
                      {formatCurrency(totalPrice)}
                    </span>
                  </div>

                  <button
                    onClick={sendWhatsApp}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold shadow-lg transition-all active:scale-[0.98] ${
                      isMinimumMet
                        ? 'bg-blue-600 text-white shadow-blue-200 hover:bg-blue-500'
                        : 'bg-slate-200 text-slate-500 shadow-none'
                    }`}
                    disabled={!isMinimumMet}
                  >
                    <MessageCircle className="h-4 w-4" />
                    {isMinimumMet
                      ? 'Finalizar Cotação via WhatsApp'
                      : `Mínimo de 5 itens (faltam ${5 - totalItems})`}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── WhatsApp FAB ───────────────────────────────────────────────────── */}
      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de mais informações sobre os colchões hospitalares.')}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/30 transition-all hover:bg-green-600 hover:shadow-2xl hover:shadow-green-500/40 active:scale-95"
        title={`Fale conosco: ${WHATSAPP_DISPLAY}`}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
    </div>
  );
}
