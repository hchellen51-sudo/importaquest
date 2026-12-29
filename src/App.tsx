import { useRef, useState } from 'react'
import type { DragEvent, ReactNode } from 'react'

const countries = [
  { id: 'us', name: 'Estados Unidos' },
  { id: 'cn', name: 'China' },
  { id: 'es', name: 'España' },
] as const
type Country = typeof countries[number]['id']
type Art = 'headphones' | 'shoes' | 'camera' | 'keyboard' | 'bag' | 'watch' | 'laptop' | 'valve' | 'led'

const products: { id: Art; name: string; country: Country; price: number; color: string; ink: string; tint: string; smallPart?: boolean; trialQuantity?: number }[] = [
  { id: 'laptop', name: 'Computadora portátil', country: 'us', price: 189, color: '#B7ACFF', ink: '#6A60B2', tint: '#26213F', trialQuantity: 7 },
  { id: 'valve', name: 'Válvula pequeña', country: 'us', price: 1.25, color: '#FFC487', ink: '#B37347', tint: '#392820', smallPart: true, trialQuantity: 100 },
  { id: 'led', name: 'Circuito LED', country: 'us', price: .85, color: '#83EEC4', ink: '#398B74', tint: '#19382F', smallPart: true, trialQuantity: 100 },
  { id: 'headphones', name: 'Auriculares inalámbricos', country: 'us', price: 79, color: '#BD9AFF', ink: '#6243B6', tint: '#241a43' },
  { id: 'shoes', name: 'Zapatillas urbanas', country: 'cn', price: 55, color: '#FFBC76', ink: '#B85B38', tint: '#382324' },
  { id: 'camera', name: 'Cámara instantánea', country: 'us', price: 129, color: '#79EBE4', ink: '#298F9B', tint: '#123138' },
  { id: 'keyboard', name: 'Teclado mecánico', country: 'es', price: 89, color: '#F6A0CE', ink: '#AA4E88', tint: '#352039' },
  { id: 'bag', name: 'Mochila de viaje', country: 'us', price: 45, color: '#C7EF85', ink: '#668C3B', tint: '#263423' },
  { id: 'watch', name: 'Reloj inteligente', country: 'us', price: 219, color: '#92C8FF', ink: '#3D6DAE', tint: '#192c48' },
]
type Product = typeof products[number]
type IconName = 'box' | 'reset' | 'help' | 'pin' | 'tag' | 'layers' | 'plus' | 'arrow' | 'check' | 'close' | 'truck' | 'info' | 'trash' | 'grid'

const paths: Record<IconName, ReactNode> = {
  box: <><path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z"/><path d="m3.5 7.5 8.5 4.6 8.5-4.6M12 12.1V21M8 5.2l8.5 4.6"/></>,
  reset: <><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/></>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.1 1.9c-1 .8-1.6 1.1-1.6 2.6m0 3h.01"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
  tag: <><path d="M20 13 13 20l-9-9V4h7l9 9Z"/><path d="M8 8h.01"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  truck: <><path d="M3 5h12v12H3V5Zm12 5h3l3 3v4h-6"/><circle cx="7" cy="18" r="2" fill="currentColor"/><circle cx="17" cy="18" r="2" fill="currentColor"/></>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  trash: <><path d="M4 7h16m-13 0 1 13h8l1-13M9 7V4h6v3m-5 4v5m4-5v5"/></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
}

const puzzlePieces = [
  { id: 0, label: '🎁', text: '1 LIBRA' },
  { id: 1, label: '✈️', text: 'GRATIS' },
  { id: 2, label: '📦', text: 'DESDE 4 LB' },
  { id: 3, label: '👤', text: '1X CLIENTE' },
  { id: 4, label: '🇨🇴', text: 'MIAMI - COL' },
  { id: 5, label: '⭐', text: '¡PREMIO!' },
]
const couponCode = '1LIBRAGRATIS'
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Flag({ country }: { country: Country }) {
  return <svg aria-hidden="true" className="shrink-0 rounded-[2px]" width="18" height="13" viewBox="0 0 18 13">
    {country === 'us' ? <><path fill="#fff" d="M0 0h18v13H0z"/><path stroke="#db5369" strokeWidth="1" d="M0 .5h18M0 2.5h18M0 4.5h18M0 6.5h18M0 8.5h18M0 10.5h18M0 12.5h18"/><path fill="#464c95" d="M0 0h8v7H0z"/></> : country === 'es' ? <><path fill="#e24957" d="M0 0h18v13H0z"/><path fill="#ffcf60" d="M0 3h18v7H0z"/></> : <><path fill="#de4551" d="M0 0h18v13H0z"/><circle cx="5" cy="4" r="2" fill="#ffe16b"/></>}
  </svg>
}

function ProductArt({ product }: { product: Product }) {
  return <div className="grid size-20 place-items-center rounded-2xl border border-white/15 text-3xl shadow-inner" style={{ backgroundColor: product.tint, color: product.color }}>
    {product.id === 'laptop' ? '💻' : product.id === 'valve' ? '⚙️' : product.id === 'led' ? '💡' : product.id === 'headphones' ? '🎧' : product.id === 'shoes' ? '👟' : product.id === 'camera' ? '📷' : product.id === 'keyboard' ? '⌨️' : product.id === 'bag' ? '🎒' : '⌚'}
  </div>
}

const dutyFreeLimit = 200
const courierMaxUsd = 2000
const courierMaxLbs = 110
const courierMaxCm = 150
const standardLimit = 6
const smallPartLimit = 100
const tariffPercent = 10
const vatPercent = 19
const money = (value: number) => `US$${value.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

function estimateTaxes(price: number, quantity: number) {
  const base = Math.round(price * 100) * quantity
  const isOver200 = price > dutyFreeLimit
  const tariff = isOver200 ? Math.round(base * tariffPercent / 100) : 0
  const vat = Math.round((base + tariff) * vatPercent / 100)
  return { isOver200, tariff: tariff / 100, vat: vat / 100, taxes: (tariff + vat) / 100, total: (base + tariff + vat) / 100 }
}

const rules: { icon: IconName; color: string; title: string; description: string }[] = [
  { icon: 'tag', color: 'bg-[#163b38] text-[#89ebce]', title: 'Hasta US$2.000 por envío', description: 'Hasta US$200: 0% arancel + 19% IVA. De US$200 a US$2.000: 10% arancel + 19% IVA (hay artículos exentos, ¡pregúntanos!).' },
  { icon: 'truck', color: 'bg-[#2c224b] text-[#d5baff]', title: 'Menos de 110 lb y 150 cm', description: 'Peso máximo de 110 lb (50 kg) y ninguna dimensión puede superar 1,50 m (150 cm).' },
  { icon: 'layers', color: 'bg-[#392841] text-[#f3b6e5]', title: 'Máximo 6 unidades por envío', description: 'Excepción: hasta 100 piezas pequeñas (válvulas y circuitos LED).' },
]

type Notice = { productId: Art; ok: boolean; title: string; message: string; taxEstimate?: ReturnType<typeof estimateTaxes> }
const buttonBase = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors'
const mainButton = `${buttonBase} bg-[#bda2ff] text-[#1a1030] hover:bg-[#d2bfff]`

function TaxBreakdown({ estimate }: { estimate: ReturnType<typeof estimateTaxes> }) {
  const rows = [
    { label: estimate.isOver200 ? `Arancel (${tariffPercent}%)` : 'Arancel (0% hasta US$200)', amount: estimate.tariff },
    { label: `IVA (${vatPercent}% igual que en Colombia)`, amount: estimate.vat },
    { label: 'Total impuestos', amount: estimate.taxes },
    { label: 'Artículos + impuestos', amount: estimate.total },
  ]
  return <div className="mt-2 border-t border-white/15 pt-2 text-xs">
    <dl className="grid gap-1">{rows.map(({ label, amount }, i) => <div key={label} className={`flex justify-between gap-2 tabular-nums ${i >= 2 ? 'font-extrabold' : ''}`}><dt>{label}</dt><dd>{money(amount)}</dd></div>)}</dl>
    <p className="mt-2 leading-snug opacity-90">El transporte es adicional según el peso. Algunos artículos tienen exención especial: ¡pregúntanos!</p>
  </div>
}
export default function App() {
  const [filter, setFilter] = useState<Country | 'all'>('all')
  const [cart, setCart] = useState<Partial<Record<Art, number>>>({})
  const [notice, setNotice] = useState<Notice | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [dialog, setDialog] = useState<'rules' | 'success'>('rules')
  const [earnedProducts, setEarnedProducts] = useState<Art[]>([])
  const [placedPieces, setPlacedPieces] = useState<number[]>([])
  const [copied, setCopied] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)

  const cartItems = products.filter(p => cart[p.id])
  const standardCount = cartItems.reduce((s, p) => s + (p.smallPart ? 0 : cart[p.id] ?? 0), 0)
  const smallPartCount = cartItems.reduce((s, p) => s + (p.smallPart ? cart[p.id] ?? 0 : 0), 0)
  const count = standardCount + smallPartCount
  const total = cartItems.reduce((s, p) => s + (cart[p.id] ?? 0) * p.price, 0)
  const totalTaxes = cartItems.reduce((s, p) => s + estimateTaxes(p.price, cart[p.id] ?? 0).taxes, 0)
  const availableMoves = Math.max(0, earnedProducts.length - placedPieces.length)
  const puzzleCompleted = placedPieces.length >= 6

  const placePiece = (id: number) => { if (availableMoves > 0 && !placedPieces.includes(id)) setPlacedPieces(p => [...p, id]) }
  const copyCoupon = () => { navigator.clipboard?.writeText(couponCode); setCopied(true); setTimeout(() => setCopied(false), 2500) }

  function add(product: Product, quantity = 1) {
    const newTotal = total + product.price * quantity
    if (newTotal > courierMaxUsd) {
      setNotice({ productId: product.id, ok: false, title: 'Supera el tope de Envío Urgente', message: `El envío urgente permite hasta ${money(courierMaxUsd)} por despacho.` })
    } else if ((product.smallPart ? smallPartCount : standardCount) + quantity > (product.smallPart ? smallPartLimit : standardLimit)) {
      setNotice({ productId: product.id, ok: false, title: 'Excede el límite de unidades', message: `Máximo ${product.smallPart ? '100 piezas pequeñas' : '6 unidades estándar'} por envío urgente.` })
    } else {
      setCart(c => ({ ...c, [product.id]: (c[product.id] ?? 0) + quantity }))
      const isNewWin = !earnedProducts.includes(product.id) && earnedProducts.length < 6
      if (isNewWin) setEarnedProducts(p => [...p, product.id])
      const est = estimateTaxes(product.price, quantity)
      setNotice({
        productId: product.id, ok: true,
        title: isNewWin ? '¡Cumple envío urgente + 1 ficha!' : '¡Agregado al envío urgente!',
        message: est.isOver200 ? 'Paga 10% arancel + 19% IVA (hay artículos exentos, ¡pregúntanos!).' : '0% arancel + 19% IVA (el mismo IVA que te cobran en Colombia).',
        taxEstimate: est,
      })
    }
  }

  const remove = (product: Product, all = false) => { setCart(c => ({ ...c, [product.id]: all ? 0 : Math.max(0, (c[product.id] ?? 0) - 1) })); setNotice(null) }
  const reset = () => { setCart({}); setFilter('all'); setNotice(null); setEarnedProducts([]); setPlacedPieces([]); setCopied(false); modal.current?.close() }
  const open = (kind: 'rules' | 'success') => { setDialog(kind); modal.current?.showModal() }
  const drop = (e: DragEvent) => { e.preventDefault(); setDragOver(false); const p = products.find(i => i.id === e.dataTransfer.getData('text/plain')); if (p) add(p) }
  return (
    <div className="min-h-screen bg-[#100e1b] pb-24 text-[#f7f3ff] lg:pb-8">
      <header className="border-b border-[#2a243b] bg-[#151122]">
        <div className="mx-auto flex min-h-[72px] max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-2 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-[13px] bg-[#bda2ff] text-[#21123f]"><Icon name="box" size={23}/></span>
            <div className="flex items-center justify-center rounded-xl bg-white/95 px-2.5 py-1 shadow-md">
              <iframe src="/logo-v-alas-animado.html" title="Logo" className="pointer-events-none h-10 w-28 overflow-hidden border-0" />
            </div>
          </div>
          <nav className="flex items-center gap-2">
            <button type="button" onClick={() => open('rules')} className={`${buttonBase} px-3 text-[#d8cde9] hover:bg-[#2a223d]`}><Icon name="help" size={17}/> Condiciones</button>
            <button type="button" onClick={reset} className={`${buttonBase} border border-[#403452] px-3 text-[#ede4fb] hover:bg-[#2a223d]`}><Icon name="reset" size={16}/> Reiniciar</button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1360px] px-4 pt-5 pb-12 sm:px-8">
        <section className="rounded-[26px] border border-[#4c3672] bg-gradient-to-br from-[#2b1c47] to-[#1a122b] p-6 sm:p-9">
          <span className="inline-block rounded-full border border-[#644893] bg-[#392653] px-3 py-1 text-xs font-extrabold tracking-widest text-[#ead8ff]">ENVÍO URGENTE A COLOMBIA</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Importar no sale <span className="text-[#c9a9ff]">costoso</span></h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#e1d5f4] sm:text-base">En Colombia también te cobran el <strong>19% de IVA</strong>. Aquí compras directo, aprovechas <strong>0% de arancel hasta US$200</strong> y armas tu paquete bajo las 4 reglas del envío urgente.</p>
        </section>

        <section className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#30283f] bg-[#1b1629] p-4"><p className="text-xs font-extrabold uppercase text-[#89ebce]">1. Peso</p><p className="mt-1 font-extrabold">Menos de {courierMaxLbs} lb (50 kg)</p></div>
          <div className="rounded-2xl border border-[#30283f] bg-[#1b1629] p-4"><p className="text-xs font-extrabold uppercase text-[#d5baff]">2. Valor</p><p className="mt-1 font-extrabold">Menos de US${courierMaxUsd.toLocaleString('es')}</p><p className="text-xs text-[#c8bcd9]">Hasta US$200: 0% arancel + 19% IVA.</p></div>
          <div className="rounded-2xl border border-[#30283f] bg-[#1b1629] p-4"><p className="text-xs font-extrabold uppercase text-[#ffc487]">3. Medidas</p><p className="mt-1 font-extrabold">Menos de 1,50 m ({courierMaxCm} cm)</p></div>
          <div className="rounded-2xl border border-[#30283f] bg-[#1b1629] p-4"><p className="text-xs font-extrabold uppercase text-[#f3b6e5]">4. Cantidad</p><p className="mt-1 font-extrabold">Máx. 6 unidades por envío</p><p className="text-xs text-[#c8bcd9]">Hay artículos exentos: ¡pregúntanos!</p></div>
        </section>

        <section className="mt-5 rounded-2xl border border-[#8b5cf6]/60 bg-[#221536] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold text-white">🧩 Rompecabezas del Cupón ({placedPieces.length}/6 fichas)</h2>
              <p className="text-xs text-[#d7cae7] sm:text-sm">Agrega 6 artículos distintos y toca las fichas iluminadas para ganar <strong>1 libra gratis</strong>.</p>
            </div>
            {availableMoves > 0 && <span className="animate-bounce rounded-full bg-[#83eec4] px-3 py-1 text-xs font-extrabold text-[#102b24]">✨ {availableMoves} {availableMoves === 1 ? 'ficha lista' : 'fichas listas'}</span>}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {puzzlePieces.map(piece => {
              const isPlaced = placedPieces.includes(piece.id)
              const canPlace = !isPlaced && availableMoves > 0
              return (
                <button key={piece.id} type="button" disabled={!canPlace} onClick={() => placePiece(piece.id)} className={`flex min-h-[74px] flex-col items-center justify-center rounded-xl border p-2 text-center ${isPlaced ? 'border-[#83eec4] bg-[#183b33] text-white' : canPlace ? 'animate-pulse border-[#bda2ff] bg-[#362254] text-[#f3eaff]' : 'border-[#342849] bg-[#140f21] text-[#786891]'}`}>
                  <span className="text-xl">{isPlaced ? piece.label : canPlace ? '🧩' : '🔒'}</span>
                  <span className="mt-1 text-[11px] font-extrabold">{isPlaced ? piece.text : canPlace ? 'Encajar ficha' : `Ficha ${piece.id + 1}`}</span>
                </button>
              )
            })}
          </div>
          {puzzleCompleted && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#83eec4] bg-[#13332b] p-4">
              <div>
                <p className="text-sm font-extrabold text-[#9ef5d8]">🎉 ¡Ganaste 1 libra gratis!</p>
                <p className="text-xs text-[#e2d5f3]">Válido <strong>una (1) sola vez por cliente</strong> en envíos <strong>superiores a 3 lb</strong> (desde 4 lb).</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg border border-dashed border-[#83eec4] bg-[#0d221d] px-3 py-1.5 font-mono text-sm font-extrabold">{couponCode}</span>
                <button type="button" onClick={copyCoupon} className="rounded-lg bg-[#83eec4] px-3 py-1.5 text-xs font-extrabold text-[#0f2922]">{copied ? '¡Copiado! ✓' : 'Copiar'}</button>
              </div>
            </div>
          )}
        </section>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
          <section>
            <h2 className="text-2xl font-extrabold">Catálogo de artículos</h2>
            <div className="mt-3 mb-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => setFilter('all')} className={`${buttonBase} rounded-full border px-3.5 ${filter === 'all' ? 'border-[#bda2ff] bg-[#bda2ff] text-[#201334]' : 'border-[#3b304e] bg-[#1b1629]'}`}>Todos</button>
              {countries.map(c => <button type="button" key={c.id} onClick={() => setFilter(c.id)} className={`${buttonBase} rounded-full border px-3.5 ${filter === c.id ? 'border-[#bda2ff] bg-[#bda2ff] text-[#201334]' : 'border-[#3b304e] bg-[#1b1629]'}`}><Flag country={c.id}/>{c.name}</button>)}
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
              {products.filter(p => filter === 'all' || p.country === filter).map(product => (
                <article key={product.id} className="rounded-2xl border border-[#382e4b] bg-[#1b1629] p-4">
                  <div className="flex items-center justify-between">
                    <ProductArt product={product}/>
                    <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${product.price <= dutyFreeLimit ? 'bg-[#163b38] text-[#89ebce]' : 'bg-[#392841] text-[#f3b6e5]'}`}>{product.price <= dutyFreeLimit ? '0% Arancel' : '10% Arancel'}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-[#d7cae7]"><Flag country={product.country}/>{countries.find(c => c.id === product.country)?.name}</div>
                  <h3 className="mt-1 font-extrabold">{product.name}</h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-lg font-extrabold" style={{ color: product.color }}>{money(product.price)}</span>
                    <button type="button" onClick={() => add(product)} className="grid size-10 place-items-center rounded-xl border border-[#614982] bg-[#302241] text-[#e4d2ff] hover:bg-[#3c2a57]"><Icon name="plus" size={18}/></button>
                  </div>
                  {notice?.productId === product.id && (
                    <div className={`mt-2 rounded-lg p-2.5 text-xs ${notice.ok ? 'bg-[#18352f] text-[#beffe9]' : 'bg-[#3b2331] text-[#ffd2dc]'}`}>
                      <p className="font-bold">{notice.title}</p>
                      <p className="mt-0.5">{notice.message}</p>
                      {notice.ok && <button type="button" onClick={() => open('success')} className="mt-2 w-full rounded-lg bg-[#bda2ff] py-1.5 font-extrabold text-[#180e26] lg:hidden">Ver resumen →</button>}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <aside id="caja-envio" className="rounded-2xl border border-[#3b2e52] bg-[#1b1629] p-5 lg:sticky lg:top-4">
            <h2 className="text-xl font-extrabold">Tu envío ({count})</h2>
            {count === 0 ? <p className="mt-3 text-sm text-[#c8bcd9]">Toca el botón + en los artículos para simular tu envío urgente.</p> : (
              <ul className="mt-3 space-y-2">{cartItems.map(p => (
                <li key={p.id} className="flex items-center justify-between border-b border-[#372b48] pb-2 text-sm">
                  <span>{p.name} ({cart[p.id]}×)</span>
                  <button type="button" onClick={() => remove(p)} className="p-1 text-[#d7c3ef]"><Icon name="trash" size={16}/></button>
                </li>
              ))}</ul>
            )}
            <div className="mt-4 space-y-1 border-t border-[#382c4b] pt-3 text-sm">
              <div className="flex justify-between"><span>Artículos:</span><strong>{money(total)}</strong></div>
              <div className="flex justify-between text-[#c8bcd9]"><span>Impuestos est.:</span><strong>{money(totalTaxes)}</strong></div>
            </div>
            <p className="mt-2 text-xs text-[#c8bcd9]">El transporte es adicional según el peso. Hay artículos exentos: <strong>¡pregúntanos!</strong></p>
            <button type="button" onClick={() => open('success')} disabled={!count} className={`${mainButton} mt-4 w-full disabled:opacity-40`}>Validar envío →</button>
          </aside>
        </div>
      </main>

      <dialog ref={modal} onClick={e => { if (e.target === e.currentTarget) modal.current?.close() }} className="m-auto w-[calc(100%-2rem)] max-w-[460px] rounded-2xl border border-[#674b91] bg-[#221931] p-6 text-[#f7f3ff] backdrop:bg-black/80">
        <h2 className="text-2xl font-extrabold">{dialog === 'rules' ? 'Condiciones Envío Urgente' : '¡Envío urgente válido!'}</h2>
        {dialog === 'rules' ? (
          <ul className="mt-3 space-y-2 text-sm text-[#e2d5f3]">{rules.map(r => <li key={r.title}><strong>{r.title}:</strong> {r.description}</li>)}</ul>
        ) : (
          <div className="mt-3 space-y-2 text-sm text-[#e2d5f3]">
            <p>Tu envío cumple las reglas ({count} artículos). Artículos: <strong>{money(total)}</strong> + impuestos est.: <strong>{money(totalTaxes)}</strong>.</p>
            <p>Recuerda: <strong>en Colombia también pagarías ese mismo 19% de IVA</strong>. El transporte es adicional según el peso y <strong>hay artículos que se vienen exentos: ¡pregúntanos por el tuyo!</strong></p>
          </div>
        )}
        <div className="mt-5 flex justify-end gap-2">
          {dialog === 'success' && <button type="button" onClick={() => modal.current?.close()} className={`${buttonBase} border border-[#58456e]`}>Seguir jugando</button>}
          <button type="button" className={mainButton} onClick={dialog === 'rules' ? () => modal.current?.close() : reset}>{dialog === 'rules' ? '¡Entendido!' : 'Nuevo envío'}</button>
        </div>
      </dialog>

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#8b5cf6] bg-[#221636] p-3 lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="text-xs"><p className="font-bold text-[#9ef5d8]">✓ {count} art. • 🧩 {placedPieces.length}/6</p><p className="text-sm font-extrabold">{money(total)} + {money(totalTaxes)} imp.</p></div>
            <button type="button" onClick={() => open('success')} className="rounded-xl bg-[#bda2ff] px-4 py-2 text-sm font-extrabold text-[#180e26]">Validar envío →</button>
          </div>
        </div>
      )}
    </div>
  )
}
