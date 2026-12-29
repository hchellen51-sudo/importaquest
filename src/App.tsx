import { useRef, useState } from 'react'
import type { ReactNode } from 'react'

const countries = [
  { id: 'us', name: 'Estados Unidos' },
  { id: 'cn', name: 'China' },
  { id: 'es', name: 'España' },
] as const
type Country = typeof countries[number]['id']
type Art = 'headphones' | 'shoes' | 'camera' | 'keyboard' | 'bag' | 'watch' | 'laptop' | 'valve' | 'led'

const products: { id: Art; name: string; country: Country; price: number; color: string; tint: string; smallPart?: boolean }[] = [
  { id: 'laptop', name: 'Computadora portátil', country: 'us', price: 189, color: '#B7ACFF', tint: '#26213F' },
  { id: 'valve', name: 'Válvula pequeña', country: 'us', price: 1.25, color: '#FFC487', tint: '#392820', smallPart: true },
  { id: 'led', name: 'Circuito LED', country: 'us', price: .85, color: '#83EEC4', tint: '#19382F', smallPart: true },
  { id: 'headphones', name: 'Auriculares inalámbricos', country: 'us', price: 79, color: '#BD9AFF', tint: '#241a43' },
  { id: 'shoes', name: 'Zapatillas urbanas', country: 'cn', price: 55, color: '#FFBC76', tint: '#382324' },
  { id: 'camera', name: 'Cámara instantánea', country: 'us', price: 129, color: '#79EBE4', tint: '#123138' },
  { id: 'keyboard', name: 'Teclado mecánico', country: 'es', price: 89, color: '#F6A0CE', tint: '#352039' },
  { id: 'bag', name: 'Mochila de viaje', country: 'us', price: 45, color: '#C7EF85', tint: '#263423' },
  { id: 'watch', name: 'Reloj inteligente', country: 'us', price: 219, color: '#92C8FF', tint: '#192c48' },
]
type Product = typeof products[number]
type IconName = 'box' | 'reset' | 'help' | 'plus' | 'trash'

const paths: Record<IconName, ReactNode> = {
  box: <><path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z"/><path d="m3.5 7.5 8.5 4.6 8.5-4.6M12 12.1V21M8 5.2l8.5 4.6"/></>,
  reset: <path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/>,
  help: <><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.1 1.9c-1 .8-1.6 1.1-1.6 2.6m0 3h.01"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  trash: <path d="M4 7h16m-13 0 1 13h8l1-13M9 7V4h6v3m-5 4v5m4-5v5"/>,
}

const puzzleTiles = [
  { id: 0, title: '✈️ ENVÍO', sub: 'MIAMI → COL' },
  { id: 1, title: '🎁 CUPÓN', sub: 'OFICIAL' },
  { id: 2, title: '⚖️ +3 LB', sub: 'DESDE 4 LB' },
  { id: 3, title: '1 LIBRA', sub: 'DE FLETE' },
  { id: 4, title: 'GRATIS', sub: '1X CLIENTE' },
  { id: 5, title: '🏆 PREMIO', sub: 'DESBLOQUEADO' },
]
const scrambledOrder = [4, 1, 5, 0, 3, 2]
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
  const emojis: Record<Art, string> = { laptop: '💻', valve: '⚙️', led: '💡', headphones: '🎧', shoes: '👟', camera: '📷', keyboard: '⌨️', bag: '🎒', watch: '⌚' }
  return <div className="grid size-16 place-items-center rounded-2xl border border-white/15 text-3xl shadow-inner" style={{ backgroundColor: product.tint }}>{emojis[product.id]}</div>
}

const dutyFreeLimit = 200
const courierMaxUsd = 2000
const standardLimit = 6
const smallPartLimit = 100
const money = (v: number) => `US$${v.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

function estimateTaxes(price: number, qty: number) {
  const base = Math.round(price * 100) * qty
  const isOver200 = price > dutyFreeLimit
  const tariff = isOver200 ? Math.round(base * 0.1) : 0
  const vat = Math.round((base + tariff) * 0.19)
  return { isOver200, tariff: tariff / 100, vat: vat / 100, taxes: (tariff + vat) / 100 }
}

const rules = [
  { title: '1. Peso máximo', description: 'Menos de 110 lb (50 kg) por envío urgente.' },
  { title: '2. Valor máximo', description: 'Menos de US$2.000. Hasta US$200: 0% arancel + 19% IVA. Más de US$200: 10% arancel + 19% IVA.' },
  { title: '3. Dimensiones', description: 'Menos de 1,50 m (150 cm) por cualquiera de sus lados.' },
  { title: '4. Cantidad y exenciones', description: 'Máximo 6 unidades por envío. Algunos artículos vienen exentos: ¡pregúntanos!' },
]

type Notice = { productId: Art; ok: boolean; title: string; message: string }
const buttonBase = 'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors'
const mainButton = `${buttonBase} bg-[#bda2ff] text-[#1a1030] hover:bg-[#d2bfff]`
export default function App() {
  const [filter, setFilter] = useState<Country | 'all'>('all')
  const [cart, setCart] = useState<Partial<Record<Art, number>>>({})
  const [notice, setNotice] = useState<Notice | null>(null)
  const [dialog, setDialog] = useState<'rules' | 'success' | 'puzzle'>('rules')
  const [unlockedIds, setUnlockedIds] = useState<number[]>([])
  const [placedIds, setPlacedIds] = useState<number[]>([])
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null)
  const [earnedProducts, setEarnedProducts] = useState<Art[]>([])
  const [copied, setCopied] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)

  const cartItems = products.filter(p => cart[p.id])
  const standardCount = cartItems.reduce((s, p) => s + (p.smallPart ? 0 : cart[p.id] ?? 0), 0)
  const smallPartCount = cartItems.reduce((s, p) => s + (p.smallPart ? cart[p.id] ?? 0 : 0), 0)
  const count = standardCount + smallPartCount
  const total = cartItems.reduce((s, p) => s + (cart[p.id] ?? 0) * p.price, 0)
  const totalTaxes = cartItems.reduce((s, p) => s + estimateTaxes(p.price, cart[p.id] ?? 0).taxes, 0)
  const puzzleCompleted = placedIds.length >= 6

  const open = (kind: 'rules' | 'success' | 'puzzle') => { setDialog(kind); modal.current?.showModal() }
  const handleSlotClick = (slotId: number) => {
    if (selectedPiece === slotId) { setPlacedIds(p => [...p, slotId]); setSelectedPiece(null) }
    else if (selectedPiece === null && unlockedIds.includes(slotId) && !placedIds.includes(slotId)) { setPlacedIds(p => [...p, slotId]) }
  }
  const copyCoupon = () => { navigator.clipboard?.writeText(couponCode); setCopied(true); setTimeout(() => setCopied(false), 2500) }

  function add(product: Product) {
    if (total + product.price > courierMaxUsd) {
      setNotice({ productId: product.id, ok: false, title: 'Supera US$2.000', message: 'El envío urgente permite menos de US$2.000.' })
    } else if ((product.smallPart ? smallPartCount : standardCount) + 1 > (product.smallPart ? smallPartLimit : standardLimit)) {
      setNotice({ productId: product.id, ok: false, title: 'Excede unidades', message: `Máximo ${product.smallPart ? '100 piezas pequeñas' : '6 unidades estándar'}.` })
    } else {
      setCart(c => ({ ...c, [product.id]: (c[product.id] ?? 0) + 1 }))
      const est = estimateTaxes(product.price, 1)
      const isNew = !earnedProducts.includes(product.id) && unlockedIds.length < 6
      if (isNew) {
        const nextPiece = scrambledOrder[unlockedIds.length]
        setEarnedProducts(p => [...p, product.id])
        setUnlockedIds(p => [...p, nextPiece])
        setSelectedPiece(nextPiece)
        open('puzzle')
      }
      setNotice({
        productId: product.id, ok: true,
        title: isNew ? '🧩 ¡Ganaste una pieza!' : '¡Agregado al envío!',
        message: est.isOver200 ? 'Paga 10% arancel + 19% IVA (hay artículos exentos: ¡pregúntanos!).' : '0% arancel + 19% IVA (el mismo IVA que cobran en Colombia).',
      })
    }
  }

  const remove = (p: Product) => { setCart(c => ({ ...c, [p.id]: Math.max(0, (c[p.id] ?? 0) - 1) })); setNotice(null) }
  const reset = () => { setCart({}); setFilter('all'); setNotice(null); setEarnedProducts([]); setUnlockedIds([]); setPlacedIds([]); setSelectedPiece(null); setCopied(false); modal.current?.close() }
  return (
    <div className="min-h-screen bg-[#100e1b] pb-24 text-[#f7f3ff] lg:pb-8">
      <header className="border-b border-[#2a243b] bg-[#151122]">
        <div className="mx-auto flex min-h-[72px] max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-[13px] bg-[#bda2ff] text-[#21123f]"><Icon name="box" size={23}/></span>
            <div className="flex items-center justify-center rounded-xl bg-white/95 px-2.5 py-1 shadow-md">
              <iframe src="/logo-v-alas-animado.html" title="Logo" className="pointer-events-none h-10 w-28 overflow-hidden border-0" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => open('puzzle')} className={`${buttonBase} border border-[#7c5cc4] bg-[#2b1d47] text-[#e4d2ff]`}>🧩 Rompecabezas ({placedIds.length}/6)</button>
            <button type="button" onClick={() => open('rules')} className={`${buttonBase} text-[#d8cde9] hover:bg-[#2a223d]`}><Icon name="help" size={17}/> Reglas</button>
            <button type="button" onClick={reset} className={`${buttonBase} border border-[#403452] text-[#ede4fb] hover:bg-[#2a223d]`}><Icon name="reset" size={16}/></button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1360px] px-4 pt-5 pb-12 sm:px-8">
        <section className="rounded-[26px] border border-[#4c3672] bg-gradient-to-br from-[#2b1c47] to-[#1a122b] p-6 sm:p-9">
          <span className="inline-block rounded-full border border-[#644893] bg-[#392653] px-3 py-1 text-xs font-extrabold tracking-widest text-[#ead8ff]">EL RETO DE IMPORTAR</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Importar no sale <span className="text-[#c9a9ff]">costoso</span></h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#e1d5f4] sm:text-base">En Colombia igual te van a subir el mismo <strong>19% de IVA</strong>. Aquí compras directo, aprovechas <strong>0% de arancel hasta US$200</strong> y armas el rompecabezas para ganar <strong>1 libra gratis</strong>.</p>
        </section>

        <section className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map(r => (
            <div key={r.title} className="rounded-2xl border border-[#30283f] bg-[#1b1629] p-4">
              <p className="text-xs font-extrabold uppercase text-[#c9a9ff]">{r.title}</p>
              <p className="mt-1 text-sm text-[#e1d5f4]">{r.description}</p>
            </div>
          ))}
        </section>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
          <section>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-extrabold">Catálogo de artículos</h2>
              <button type="button" onClick={() => open('puzzle')} className="rounded-full border border-[#83eec4]/40 bg-[#362254] px-3.5 py-1.5 text-xs font-extrabold text-[#9ef5d8]">🧩 Ver tablero ({placedIds.length}/6)</button>
            </div>
            <div className="mt-3 mb-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => setFilter('all')} className={`${buttonBase} rounded-full border ${filter === 'all' ? 'border-[#bda2ff] bg-[#bda2ff] text-[#201334]' : 'border-[#3b304e] bg-[#1b1629]'}`}>Todos</button>
              {countries.map(c => <button type="button" key={c.id} onClick={() => setFilter(c.id)} className={`${buttonBase} rounded-full border ${filter === c.id ? 'border-[#bda2ff] bg-[#bda2ff] text-[#201334]' : 'border-[#3b304e] bg-[#1b1629]'}`}><Flag country={c.id}/>{c.name}</button>)}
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
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
          <aside className="rounded-2xl border border-[#3b2e52] bg-[#1b1629] p-5 lg:sticky lg:top-4">
            <h2 className="text-xl font-extrabold">Tu envío ({count})</h2>
            {count === 0 ? <p className="mt-3 text-sm text-[#c8bcd9]">Toca + en los artículos para armar el rompecabezas.</p> : (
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
            <p className="mt-2 text-xs text-[#c8bcd9]">Transporte adicional según el peso. Hay artículos exentos: <strong>¡pregúntanos!</strong></p>
            <button type="button" onClick={() => open('success')} disabled={!count} className={`${mainButton} mt-4 w-full disabled:opacity-40`}>Validar envío →</button>
          </aside>
        </div>
      </main>

      <dialog ref={modal} onClick={e => { if (e.target === e.currentTarget) modal.current?.close() }} className="m-auto w-[calc(100%-1.5rem)] max-w-[480px] rounded-2xl border border-[#674b91] bg-[#221931] p-5 text-[#f7f3ff] backdrop:bg-black/80">
        {dialog === 'puzzle' ? (
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#9ef5d8]">🧩 Arma el Cupón ({placedIds.length}/6)</h2>
              <button type="button" onClick={() => modal.current?.close()} className="rounded-lg bg-[#38294e] px-2.5 py-1 text-xs font-bold">Cerrar ✕</button>
            </div>
            <p className="mt-1 text-xs text-[#e2d5f3]">{puzzleCompleted ? '¡Completaste el cupón!' : '1. Toca tu pieza abajo. 2. Toca su hueco iluminado en el tablero.'}</p>
            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border-2 border-[#bda2ff] bg-[#140e24] p-2">
              {puzzleTiles.map(tile => {
                const isPlaced = placedIds.includes(tile.id)
                const isTarget = selectedPiece === tile.id
                return (
                  <button key={tile.id} type="button" onClick={() => handleSlotClick(tile.id)} className={`flex min-h-[72px] flex-col items-center justify-center rounded-lg border p-1 text-center ${isPlaced ? 'border-[#83eec4] bg-[#183b33] text-white' : isTarget ? 'animate-pulse border-2 border-dashed border-[#83eec4] bg-[#362254] text-[#9ef5d8]' : 'border-[#2f2445] bg-[#191329] text-[#6d5c87]'}`}>
                    {isPlaced ? (<><span className="text-sm font-extrabold text-[#9ef5d8]">{tile.title}</span><span className="text-[10px]">{tile.sub}</span></>) : (<span className="text-xs font-bold">{isTarget ? '¡Encajar aquí!' : `Hueco ${tile.id + 1}`}</span>)}
                  </button>
                )
              })}
            </div>
            <div className="mt-3">
              <p className="text-xs font-bold text-[#c9a9ff]">Piezas ganadas (toca una):</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {unlockedIds.filter(id => !placedIds.includes(id)).map(id => (
                  <button key={id} type="button" onClick={() => setSelectedPiece(id)} className={`rounded-xl border px-3 py-2 text-xs font-extrabold ${selectedPiece === id ? 'border-[#83eec4] bg-[#83eec4] text-[#102b24]' : 'border-[#bda2ff] bg-[#362254] text-white'}`}>🧩 {puzzleTiles[id].title}</button>
                ))}
              </div>
            </div>
            {puzzleCompleted && (
              <div className="mt-3 rounded-xl border border-[#83eec4] bg-[#13332b] p-3 text-center">
                <p className="text-sm font-extrabold text-[#9ef5d8]">🎉 ¡1 libra gratis desbloqueada!</p>
                <p className="mt-1 text-xs text-[#e2d5f3]">Válido <strong>1 vez por cliente</strong> en envíos <strong>superiores a 3 lb</strong>.</p>
                <div className="mt-2 flex items-center justify-center gap-2">
                  <span className="rounded-lg border border-dashed border-[#83eec4] bg-[#0d221d] px-3 py-1 font-mono text-sm font-extrabold">{couponCode}</span>
                  <button type="button" onClick={copyCoupon} className="rounded-lg bg-[#83eec4] px-3 py-1 text-xs font-extrabold text-[#0f2922]">{copied ? '¡Copiado! ✓' : 'Copiar'}</button>
                </div>
              </div>
            )}
            <button type="button" onClick={() => modal.current?.close()} className={`${mainButton} mt-4 w-full`}>{puzzleCompleted ? '¡Listo!' : 'Seguir eligiendo'}</button>
          </div>
        ) : dialog === 'rules' ? (
          <div>
            <h2 className="text-2xl font-extrabold">Condiciones Envío Urgente</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#e2d5f3]">{rules.map(r => <li key={r.title}><strong>{r.title}:</strong> {r.description}</li>)}</ul>
            <button type="button" onClick={() => modal.current?.close()} className={`${mainButton} mt-5 w-full`}>¡Entendido!</button>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-extrabold">¡Envío urgente válido!</h2>
            <p className="mt-3 text-sm text-[#e2d5f3]">Tu caja cumple las reglas ({count} artículos). Artículos: <strong>{money(total)}</strong> + impuestos est.: <strong>{money(totalTaxes)}</strong>.</p>
            <p className="mt-2 text-sm text-[#c8bcd9]">Recuerda: <strong>en Colombia igual te van a subir ese mismo 19% de IVA</strong>. El transporte es adicional según el peso y <strong>hay artículos que se vienen exentos: ¡pregúntanos!</strong></p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => modal.current?.close()} className={`${buttonBase} border border-[#58456e]`}>Seguir jugando</button>
              <button type="button" className={mainButton} onClick={reset}>Nuevo envío</button>
            </div>
          </div>
        )}
      </dialog>

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#8b5cf6] bg-[#221636] p-3 lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
            <button type="button" onClick={() => open('puzzle')} className="rounded-xl border border-[#83eec4]/50 bg-[#183b33] px-3 py-2 text-xs font-extrabold text-[#9ef5d8]">🧩 {placedIds.length}/6</button>
            <p className="text-xs font-extrabold">{money(total)} + {money(totalTaxes)} imp.</p>
            <button type="button" onClick={() => open('success')} className="rounded-xl bg-[#bda2ff] px-3.5 py-2 text-xs font-extrabold text-[#180e26]">Validar →</button>
          </div>
        </div>
      )}
    </div>
  )
}
