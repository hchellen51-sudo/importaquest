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

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Flag({ country }: { country: Country }) {
  return <svg aria-hidden="true" className="shrink-0 rounded-[2px]" width="18" height="13" viewBox="0 0 18 13">
    {country === 'us' ? <><path fill="#fff" d="M0 0h18v13H0z"/><path stroke="#db5369" strokeWidth="1" d="M0 .5h18M0 2.5h18M0 4.5h18M0 6.5h18M0 8.5h18M0 10.5h18M0 12.5h18"/><path fill="#464c95" d="M0 0h8v7H0z"/><path stroke="#fff" strokeDasharray="1 1.4" d="M1 1.5h6M1 3.5h6M1 5.5h6"/></> : country === 'es' ? <><path fill="#e24957" d="M0 0h18v13H0z"/><path fill="#ffcf60" d="M0 3h18v7H0z"/><path fill="#bb3c44" d="M5 5h2v3H5z"/></> : <><path fill="#de4551" d="M0 0h18v13H0z"/><path fill="#ffe16b" d="m4 1.5.7 1.8 1.8.1-1.4 1.1.4 1.8L4 5.3 2.5 6.3l.4-1.8-1.4-1.1 1.8-.1zM7 2h1v1H7zm1 2h1v1H8zM7 6h1v1H7z"/></>}
  </svg>
}

function HeroArt() {
  return <svg aria-hidden="true" viewBox="0 0 560 296" fill="none" className="h-full w-full">
    <defs>
      <radialGradient id="orb"><stop stopColor="#543894"/><stop offset="1" stopColor="#281b51"/></radialGradient>
      <linearGradient id="parcelTop" x1="240" y1="66" x2="391" y2="142" gradientUnits="userSpaceOnUse"><stop stopColor="#e0c8ff"/><stop offset="1" stopColor="#ab80ff"/></linearGradient>
      <linearGradient id="parcelLeft" x1="234" y1="112" x2="320" y2="233" gradientUnits="userSpaceOnUse"><stop stopColor="#ac80ff"/><stop offset="1" stopColor="#7950d6"/></linearGradient>
      <linearGradient id="parcelRight" x1="395" y1="110" x2="315" y2="231" gradientUnits="userSpaceOnUse"><stop stopColor="#8155df"/><stop offset="1" stopColor="#5633aa"/></linearGradient>
      <pattern id="heroDots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#aa82fa" opacity=".35"/></pattern>
    </defs>
    <path fill="url(#heroDots)" d="M74 18h452v262H74z" opacity=".67"/>
    <circle cx="319" cy="146" r="122" fill="url(#orb)" stroke="#885ec8" strokeOpacity=".47"/>
    <circle cx="319" cy="146" r="133" stroke="#a079e6" strokeOpacity=".25" strokeDasharray="3 7"/>
    <path d="M197 146h244M215 83h209m-209 126h209M319 24v244" stroke="#a888e5" strokeOpacity=".23"/>
    <ellipse cx="319" cy="146" rx="74" ry="122" stroke="#a888e5" strokeOpacity=".25"/>
    <ellipse cx="319" cy="146" rx="33" ry="122" stroke="#a888e5" strokeOpacity=".22"/>
    <path d="M130 202c-67-1 51-87 153-112 109-27 234-23 218 17-8 21-58 56-123 81-65 25-210 52-248 14Z" stroke="#c1a4fa" strokeWidth="1.5" strokeDasharray="5 7" opacity=".73"/>
    <ellipse cx="318" cy="227" rx="92" ry="12" fill="#180d33" opacity=".48"/>
    <path d="m231 106 85-43 87 43-87 45-85-45Z" fill="url(#parcelTop)" stroke="#dec5ff" strokeWidth="1.3" strokeLinejoin="round"/>
    <path d="m231 106 85 45v88l-85-46v-87Z" fill="url(#parcelLeft)" stroke="#bf9bfa" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="m316 151 87-45v87l-87 46v-88Z" fill="url(#parcelRight)" stroke="#a784f2" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="m264 90 85 44 20-10-87-43-18 9Z" fill="#f4deff"/>
    <path d="m349 134 20-10v29l-5-1-5 5-5-1-5 5v-27Z" fill="#c6a3ff"/>
    <path d="m246 152 0 28 40 21v-28l-40-21Z" fill="#f3eaff"/>
    <path d="m252 165 27 14m-27-8 15 8m-15-2 21 11" stroke="#8958d6" strokeWidth="1.6" strokeLinecap="round"/>
    <path d="m384 179 7-4m-7 10 7-4" stroke="#c8a9ff" strokeWidth="2" strokeLinecap="round"/>
    <path d="M444 57v20m-10-10h20M182 118v14m-7-7h14m240 95v16m-8-8h16M254 38v12m-6-6h12" stroke="#d6b6ff" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="208" cy="200" r="4" fill="#83ecd7"/><circle cx="474" cy="167" r="3" fill="#b991ff"/><circle cx="377" cy="40" r="3" fill="#83ecd7"/><circle cx="171" cy="69" r="2" fill="#b991ff"/>
    <g transform="translate(481 120) rotate(15)">
      <rect x="-17" y="-17" width="34" height="34" rx="10" fill="#30204d" stroke="#9d76de"/>
      <path d="M6-8-10-2l7 2 3 7L6-8ZM-3 0l6-5" stroke="#e4caff" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/>
    </g>
    <g transform="translate(192 215) rotate(-12)">
      <rect x="-18" y="-18" width="36" height="36" rx="11" fill="#193b3d" stroke="#65dfc6"/>
      <path d="m-7 0 5 5L8-5" stroke="#8cf5d9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
}

function ProductArt({ product }: { product: Product }) {
  const { id, color: c, ink: d } = product
  const art: Record<Art, ReactNode> = {
    laptop: <g transform="rotate(-9 100 64)"><rect x="53" y="27" width="94" height="64" rx="7" fill={d}/><rect x="56" y="25" width="88" height="61" rx="6" fill={c}/><rect x="62" y="32" width="76" height="47" rx="3" fill="#2c2251"/><path d="m74 69 18-18 12 11 15-17 11 12v14H74Z" fill={d}/><circle cx="115" cy="43" r="4" fill="#dfd5ff"/><path d="m56 86-19 12a5 5 0 0 0 5 6h116a5 5 0 0 0 5-6l-19-12Z" fill={c}/><path d="M85 97h30" stroke={d} strokeWidth="2" strokeLinecap="round"/></g>,
    valve: <g transform="rotate(-14 100 64)"><path d="M65 63h70v28H65z" fill={d}/><rect x="44" y="59" width="29" height="36" rx="5" fill={c}/><rect x="127" y="59" width="29" height="36" rx="5" fill={c}/><path d="M51 63v28m7-28v28m7-28v28m69-28v28m7-28v28m7-28v28" stroke={d} strokeWidth="2"/><circle cx="100" cy="77" r="23" fill={c}/><circle cx="100" cy="77" r="15" fill={d}/><path d="m100 65 10 6v12l-10 6-10-6V71Z" fill={c}/><path d="M100 53V32m-22 0h44" stroke={c} strokeWidth="8" strokeLinecap="round"/><path d="M83 29h34" stroke="#FFE5C7" strokeWidth="2" strokeLinecap="round"/></g>,
    led: <g transform="rotate(-12 100 64)"><rect x="53" y="38" width="99" height="62" rx="9" fill={d}/><rect x="48" y="33" width="99" height="62" rx="9" fill={c}/><path d="M57 57h14l11 11h34m-55 16h28l14-22h33m-17-19v9h17" stroke={d} strokeWidth="2" strokeLinejoin="round"/><rect x="88" y="61" width="20" height="17" rx="3" fill="#245349"/>{[62, 95, 128].map(x => <g key={x}><circle cx={x} cy="47" r="8" fill="#388d71"/><circle cx={x} cy="47" r="5" fill="#edffaf"/></g>)}<circle cx="135" cy="84" r="3" fill="#245349"/></g>,
Usa el código con precaución.
headphones: ,
shoes: ,
camera: ,
keyboard: {[0, 1, 2].map(row => {Array.from({ length: 9 }, (_, col) => <rect key={col} x={45 + col * 12} y={44 + row * 10} width="9" height="7" rx="1.5" fill={(row + col) % 6 === 0 ? '#ffe3f4' : '#fbbadd'}/>)})},
bag: ,
watch: ,
}
return 





{art[id]}

}
const limit = 200
const standardLimit = 6
const smallPartLimit = 100
const tariffPercent = 10
const vatPercent = 19
const money = (value: number) => US$${value.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
function estimateTaxes(price: number, quantity: number) {
const base = Math.round(price * 100) * quantity
const tariff = Math.round(base * tariffPercent / 100)
const vat = Math.round((base + tariff) * vatPercent / 100)
return { tariff: tariff / 100, vat: vat / 100, taxes: (tariff + vat) / 100, total: (base + tariff + vat) / 100 }
}
const rules: { icon: IconName; color: string; title: string; description: string }[] = [
{ icon: 'pin', color: 'bg-[#2c224b] text-[#d5baff]', title: 'Origen: Estados Unidos', description: 'Otros orígenes pagan impuestos.' },
{ icon: 'tag', color: 'bg-[#163b38] text-[#89ebce]', title: 'Menos de US$200 por unidad', description: Por encima de US$200: ${tariffPercent}% de arancel y ${vatPercent}% de IVA, incluso si viene de EE. UU. },
{ icon: 'layers', color: 'bg-[#392841] text-[#f3b6e5]', title: 'Máximo 6 unidades por envío', description: 'Excepción: hasta 100 piezas pequeñas en total entre válvulas y circuitos LED.' },
]
type Notice = { productId: Art; ok: boolean; title: string; message: string; taxEstimate?: ReturnType }
const buttonBase = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-colors'
const mainButton = ${buttonBase} bg-[#bda2ff] text-[#1a1030] hover:bg-[#d2bfff]
function TaxBreakdown({ estimate }: { estimate: ReturnType }) {
const rows = [
{ label: Arancel (${tariffPercent}%), amount: estimate.tariff },
{ label: IVA (${vatPercent}%), amount: estimate.vat },
{ label: 'Impuestos estimados', amount: estimate.taxes },
{ label: 'Total con impuestos', amount: estimate.total },
]
return 

{rows.map(({ label, amount }, index) => <div key={label} className={flex flex-wrap justify-between gap-x-2 tabular-nums ${index >= 2 ? 'font-extrabold' : ''}}>
{label}{money(amount)}
)}
El IVA se calcula sobre el precio más el arancel. No incluye flete ni seguro.
}
export default function App() {
const [filter, setFilter] = useState<Country | 'all'>('all')
const [cart, setCart] = useState<Partial<Record<Art, number>>>({})
const [notice, setNotice] = useState<Notice | null>(null)
const [dragOver, setDragOver] = useState(false)
const [dialog, setDialog] = useState<'rules' | 'success'>('rules')
const modal = useRef(null)
const cartItems = products.filter(product => cart[product.id])
const standardCount = cartItems.reduce((sum, product) => sum + (product.smallPart ? 0 : cart[product.id] ?? 0), 0)
const smallPartCount = cartItems.reduce((sum, product) => sum + (product.smallPart ? cart[product.id] ?? 0 : 0), 0)
const count = standardCount + smallPartCount
const total = cartItems.reduce((sum, product) => sum + (cart[product.id] ?? 0) * product.price, 0)
function add(product: Product, quantity = 1) {
if (product.price > limit) {
setNotice({
productId: product.id,
ok: false,
title: 'Este artículo paga impuestos',
message: ${product.name} cuesta ${money(product.price)} por unidad. No se agregó al envío del reto sin impuestos.,
taxEstimate: estimateTaxes(product.price, quantity),
})
} else if (product.country !== 'us') {
const country = countries.find(item => item.id === product.country)?.name
setNotice({ productId: product.id, ok: false, title: 'Este artículo paga impuestos', message: ${product.name} viene de ${country}. Para este reto, elige un artículo de Estados Unidos. })
} else if (product.price >= limit) {
setNotice({ productId: product.id, ok: false, title: 'Fuera del límite', message: ${product.name} cuesta ${money(product.price)} por unidad. Para pasar sin impuestos en el juego, debe costar menos de US$200. })
} else if ((product.smallPart ? smallPartCount : standardCount) + quantity > (product.smallPart ? smallPartLimit : standardLimit)) {
const remaining = product.smallPart ? smallPartLimit - smallPartCount : standardLimit - standardCount
const maximum = product.smallPart ? '100 piezas pequeñas entre válvulas y circuitos LED' : '6 unidades estándar'
setNotice({ productId: product.id, ok: false, title: 'No se agregó: excede el límite', message: El máximo por envío es de ${maximum}. ${remaining === 0 ? 'Ya alcanzaste ese límite.' : remaining === 1 ? 'Puedes agregar 1 unidad más.' : Puedes agregar hasta ${remaining} unidades más.} })
} else {
setCart(current => ({ ...current, [product.id]: (current[product.id] ?? 0) + quantity }))
setNotice({ productId: product.id, ok: true, title: quantity === 1 ? '¡Artículo aprobado!' : ¡${quantity} unidades aprobadas!, message: Agregaste ${quantity === 1 ? '1 unidad' : ${quantity} unidades} de «${product.name}» a tu envío. })
setTimeout(() => {
const el = document.getElementById('caja-envio')
if (el) {
el.scrollIntoView()
window.scrollBy(0, -10)
}
}, 300)
}
}
function remove(product: Product, all = false) {
setCart(current => ({ ...current, [product.id]: all ? 0 : Math.max(0, (current[product.id] ?? 0) - 1) }))
setNotice(null)
}
function reset() {
setCart({})
setFilter('all')
setNotice(null)
modal.current?.close()
}
function open(kind: 'rules' | 'success') {
setDialog(kind)
modal.current?.showModal()
}
function drop(event: DragEvent) {
event.preventDefault()
setDragOver(false)
const product = products.find(item => item.id === event.dataTransfer.getData('text/plain'))
if (product) add(product)
}
return (
<button type="button" onClick={() => open('rules')} className={${buttonBase} px-2 text-[#d8cde9] hover:bg-[#2a223d] sm:px-3}> Reglas
<button type="button" onClick={reset} className={${buttonBase} border border-[#403452] px-2 text-[#ede4fb] hover:bg-[#2a223d] sm:px-3}> Reiniciar


 SIMULADOR DE IMPORTACIONES
El reto de losUS$200
Explora el catálogo y arma un envío que pase la aduana del juego sin pagar impuestos.
{rules.map(rule => 
<span className={grid size-10 shrink-0 place-items-center rounded-xl ${rule.color}}>
{rule.title}{rule.description}
)}
¿Cómo ganar el reto?
1. Elige país: Selecciona artículos de Estados Unidos 🇺🇸.
2. Arma tu caja: Toca el botón + (máx. 6 unidades y menos de US$200).
3. Gana: Presiona el botón morado Validar envío.

 ZONA DE COMPRA
Catálogo de artículos
Prueba artículos de distintos países y descubre cuáles pasan.
<button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')} className={${buttonBase} rounded-full border px-3.5 ${filter === 'all' ? 'border-[#bda2ff] bg-[#bda2ff] text-[#201334]' : 'border-[#3b304e] bg-[#1b1629] text-[#e5d9f3] hover:bg-[#302440]'}}>Todos
{countries.map(country => <button type="button" key={country.id} aria-pressed={filter === country.id} onClick={() => setFilter(country.id)} className={${buttonBase} rounded-full border px-3.5 ${filter === country.id ? 'border-[#bda2ff] bg-[#bda2ff] text-[#201334]' : 'border-[#3b304e] bg-[#1b1629] text-[#e5d9f3] hover:bg-[#302440]'}}>{country.name})}


{products.filter(product => filter === 'all' || product.country === filter).map(product => (
<article key={product.id} draggable onDragStart={event => { event.dataTransfer.setData('text/plain', product.id); event.dataTransfer.effectAllowed = 'copy' }} className="group min-w-0 cursor-grab overflow-hidden rounded-[17px] border border-[#382e4b] bg-[#1b1629] transition-colors hover:border-[#795ba9] active:cursor-grabbing">
<div className="grid h-[130px] place-items-center border-b border-white/10" style={{ background: radial-gradient(ellipse at 49% 43%, ${product.tint} 24%, #191529 100%) }}>

{countries.find(country => country.id === product.country)?.name}
{product.name}
{product.smallPart && Pieza pequeña · Excepción}

<span className="font-display text-[17px] font-extrabold tracking-tight" style={{color: product.color}}>{money(product.price)}{product.smallPart && / ud.}
<button type="button" aria-label={Agregar ${product.name} al envío} onClick={() => add(product)} className="grid size-11 place-items-center rounded-xl text-[#e4d2ff] hover:bg-[#3c2a57]">

{product.trialQuantity !== undefined && <button type="button" aria-label={Probar ${product.trialQuantity} unidades de ${product.name}} onClick={() => add(product, product.trialQuantity)} className={${buttonBase} mb-1 w-full border border-[#614982] bg-[#302241] text-[#e4d2ff] hover:bg-[#3c2a57]}>Probar {product.trialQuantity} unidades}
{notice?.productId === product.id && (
<div className={mb-1 rounded-lg px-2.5 py-2 text-sm lg:hidden ${notice.ok ? 'bg-[#18352f] text-[#beffe9]' : 'bg-[#3b2331] text-[#ffd2dc]'}}>
{notice.title}
{notice.message}
{notice.ok && (
<button
type="button"
onClick={() => open('success')}
className="mt-2 w-full rounded-lg bg-[#bda2ff] px-3 py-1.5 text-center text-xs font-extrabold text-[#180e26] shadow"
>
Ir a Validar envío ↓

)}

)}


))}
<aside id="caja-envio" aria-labelledby="shipment-title" className="rounded-[20px] border border-[#3b2e52] bg-[#1b1629] lg:sticky lg:top-4" onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy'; setDragOver(true) }} onDragLeave={() => setDragOver(false)} onDrop={drop}>


Tu envíoControl de aduana
<span aria-label={${count} artículos en el envío} className="grid min-w-8 place-items-center rounded-full bg-[#36264f] px-2 py-1 text-sm font-extrabold text-[#e3ceff]">{count}


<div className={rounded-[15px] border border-dashed ${dragOver ? 'border-[#d0b4ff] bg-[#322249]' : 'border-[#5a4678] bg-[#171224]'}}>
{count === 0 ? 
{dragOver ? 'Suelta el artículo aquí' : 'Tu envío está vacío'}
Arrastra un artículo aquí o toca el botón + para agregarlo.
 : 
{cartItems.map(product => 

<span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg" style={{ background: product.tint }}>
{product.name}{cart[product.id]} × {money(product.price)}
<button type="button" aria-label={Quitar una unidad de ${product.name}} onClick={() => remove(product)} className="grid size-11 shrink-0 place-items-center rounded-lg text-[#d7c3ef] hover:bg-[#36264f]">

{product.smallPart && (cart[product.id] ?? 0) > 1 && <button type="button" aria-label={Quitar todas las unidades de ${product.name}} onClick={() => remove(product, true)} className={${buttonBase} mt-1 text-[#d7c3ef] hover:bg-[#36264f]}>Quitar lote}
)}
}


Unidades estándar{standardCount} / {standardLimit}
Piezas pequeñas{smallPartCount} / {smallPartLimit}


{notice && <div className={mt-3 flex gap-2 rounded-xl border p-3 text-sm ${notice.ok ? 'border-[#305f55] bg-[#18352f] text-[#beffe9]' : 'border-[#804859] bg-[#3b2331] text-[#ffd2dc]'}}>
<Icon name={notice.ok ? 'check' : 'info'} size={17}/>{notice.title}{notice.message}{notice.taxEstimate && }
}

Total artículos{money(total)}
No paga impuestos (0% arancel y 0% IVA). El transporte es adicional según el peso.
<button type="button" onClick={() => open('success')} disabled={!count} className={${mainButton} mt-3 w-full justify-between disabled:cursor-not-allowed disabled:bg-[#30253f] disabled:text-[#bcaccf]}> Validar envío


 Simulación educativa. Las reglas del reto no sustituyen la normativa aduanera real.
<dialog ref={modal} aria-labelledby="dialog-title" onClick={event => { if (event.target === event.currentTarget) modal.current?.close() }} className="m-auto w-[calc(100%-2rem)] max-w-[460px] rounded-[22px] border border-[#674b91] bg-[#221931] p-0 text-[#f7f3ff] backdrop:bg-[#080612]/80">


<Icon name={dialog === 'rules' ? 'help' : 'check'} size={24}/>
<button type="button" autoFocus aria-label="Cerrar" onClick={() => modal.current?.close()} className="grid size-11 place-items-center rounded-xl text-[#e1d2f5] hover:bg-[#38294e]">

{dialog === 'rules' ? 'Cómo jugar' : '¡Envío aprobado!'}
{dialog === 'rules' ? {rules.map(rule => {rule.title}. {rule.description})} : Pasaste la aduana del juego sin impuestos. {count === 1 ? 'Tu artículo cumple' : Tus ${count} artículos cumplen} las reglas. El valor de los artículos es {money(total)}.}
{dialog === 'success' && Este envío no paga impuestos (0% arancel y 0% IVA), pero recuerda que el valor mostrado es solo de los artículos: el transporte internacional es adicional y depende del peso de la mercancía.}

{dialog === 'success' && <button type="button" onClick={() => modal.current?.close()} className={${buttonBase} border border-[#58456e] hover:bg-[#38294e]}>Seguir jugando}
<button type="button" className={mainButton} onClick={dialog === 'rules' ? () => modal.current?.close() : reset}>{dialog === 'rules' ? '¡A jugar!' : 'Nuevo envío'}
{count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#8b5cf6] bg-[#221636] p-3 shadow-2xl lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#9ef5d8]">✓ {count === 1 ? '1 artículo aprobado' : `${count} artículos aprobados`}</p>
              <p className="text-sm font-extrabold text-white">Total: {money(total)} <span className="text-xs font-normal text-[#c8bcd9]">(+ flete)</span></p>
            </div>
            <button
              type="button"
              onClick={() => open('success')}
              className="shrink-0 rounded-xl bg-[#bda2ff] px-4 py-2.5 text-sm font-extrabold text-[#180e26] shadow-lg active:scale-95"
            >
              Validar envío →
            </button>
          </div>
        </div>
      )}



)
}
