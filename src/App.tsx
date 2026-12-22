import { useMemo, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, Search, ShoppingBag, X } from 'lucide-react'

type Product = { id: number; name: string; category: string; price: string; note: string; image: string; tag?: string }
const products: Product[] = [
  { id: 1, name: 'The Regent — 3 Piece', category: 'Gents', price: 'PKR 24,500', note: 'Tailored form · Deep charcoal', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85', tag: 'Bestseller' },
  { id: 2, name: 'Ivory Heirloom', category: 'Ladies', price: 'PKR 18,900', note: 'A refined occasion silhouette', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85', tag: 'New season' },
  { id: 3, name: 'Noir — Eau de Parfum', category: 'Fragrances', price: 'PKR 8,500', note: 'Warm woods · Amber · 50 ml', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'The Classic Waistcoat', category: 'Gents', price: 'PKR 9,800', note: 'A considered finishing layer', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85' },
]
const categories = [
  { title: 'Gents Collection', urdu: 'مردانہ ملبوسات', image: 'https://images.unsplash.com/photo-1593032465175-8f1f1b4b5b34?auto=format&fit=crop&w=1200&q=85', count: '01 / Tailored essentials' },
  { title: 'Ladies Collection', urdu: 'خواتین کے ملبوسات', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85', count: '02 / Timeless expression' },
  { title: 'Signature Fragrances', urdu: 'خوشبوؤں کا انتخاب', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=85', count: '03 / Leave an impression' },
]

function App() {
  const [active, setActive] = useState('All')
  const [cart, setCart] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const shown = useMemo(() => active === 'All' ? products : products.filter(p => p.category === active), [active])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return <main>
    <div className="announcement">COMPLIMENTARY DELIVERY ON ORDERS OVER PKR 20,000 <span>✦</span> MADE WITH INTENTION</div>
    <header className="header">
      <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={`nav nav-left ${menuOpen ? 'nav-visible' : ''}`}>
        <button onClick={() => goTo('collections')}>Collections</button>
        <button onClick={() => goTo('story')}>Our Story</button>
        <button onClick={() => goTo('featured')}>The Edit</button>
      </nav>
      <a className="brand" href="#" aria-label="Saleem Cloth home"><span>SALEEM</span><small className="urdu">کلاتھ</small></a>
      <div className="nav nav-right">
        <button className="search-action" onClick={() => setSearchOpen(!searchOpen)}><Search size={16}/> <span>Search</span></button>
        <button className="bag-action" onClick={() => alert(`Your bag has ${cart} item(s). This is a frontend demo; checkout is not connected yet.`)}><ShoppingBag size={17}/> <span>Bag ({cart})</span></button>
      </div>
    </header>
    {searchOpen && <div className="search-panel"><Search size={18}/><input autoFocus placeholder="Search the collection..." onKeyDown={e => e.key === 'Escape' && setSearchOpen(false)}/><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18}/></button></div>}
    <section className="hero">
      <img className="hero-image" src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=2200&q=90" alt="Elegant tailored menswear" />
      <div className="hero-shade"/>
      <div className="hero-content">
        <p className="eyebrow light">THE ART OF EVERYDAY ELEGANCE</p>
        <h1>Wear your<br/><em>distinction.</em></h1>
        <p className="hero-copy">Thoughtfully selected clothing and signature scents.<br/>Made for the moments that matter.</p>
        <button className="light-cta" onClick={() => goTo('collections')}>EXPLORE THE COLLECTION <ArrowUpRight size={16}/></button>
      </div>
      <div className="hero-index"><span>01</span><i/> 03</div>
      <div className="hero-urdu">لباس صرف پہنا نہیں جاتا، محسوس کیا جاتا ہے۔</div>
    </section>
    <section className="intro">
      <p className="eyebrow">A QUIETER KIND OF LUXURY</p>
      <h2>Elegance is not excess.<br/><em>It is intention.</em></h2>
      <p className="intro-copy">At Saleem Cloth, we believe personal style is a language of its own. Discover considered pieces, timeless silhouettes and fragrances that stay with you.</p>
      <span className="intro-mark">S<span>.</span></span>
    </section>
    <section className="collections section-pad" id="collections">
      <div className="section-heading"><div><p className="eyebrow">DISCOVER YOUR STYLE</p><h2>Curated <em>collections</em></h2></div><button className="text-link" onClick={() => goTo('featured')}>VIEW THE EDIT <ArrowUpRight size={15}/></button></div>
      <div className="category-grid">
        {categories.map((c, i) => <button className="category-card" key={c.title} onClick={() => { setActive(i === 0 ? 'Gents' : i === 1 ? 'Ladies' : 'Fragrances'); goTo('featured') }}>
          <img src={c.image} alt={c.title}/><span className="category-number">0{i+1}</span><span className="category-info"><small>{c.count}</small><strong>{c.title}</strong><span className="category-urdu">{c.urdu}</span></span><span className="category-arrow"><ArrowUpRight size={19}/></span>
        </button>)}
      </div>
    </section>
    <section className="featured section-pad" id="featured">
      <div className="section-heading"><div><p className="eyebrow">SELECTED FOR YOU</p><h2>The considered <em>edit</em></h2></div><p className="section-note">Pieces to keep. Scents to remember.</p></div>
      <div className="filters">{['All','Gents','Ladies','Fragrances'].map(f => <button key={f} className={active === f ? 'filter active' : 'filter'} onClick={() => setActive(f)}>{f}</button>)}</div>
      <div className="product-grid">{shown.map(p => <article className="product" key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/>{p.tag && <span className="product-tag">{p.tag}</span>}<button className="quick-add" onClick={() => setCart(n => n + 1)}>ADD TO BAG <span>+</span></button></div><div className="product-meta"><div><p className="product-category">{p.category}</p><h3>{p.name}</h3><p className="product-note">{p.note}</p></div><strong>{p.price}</strong></div></article>)}</div>
      {shown.length === 0 && <p className="empty">New pieces are being prepared for this collection.</p>}
    </section>
    <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" alt="Fashion editorial portrait"/></div><div className="story-copy"><p className="eyebrow">THE SALEEM CLOTH POINT OF VIEW</p><h2>Rooted in detail.<br/><em>Made to be remembered.</em></h2><p>We bring together the spirit of refined eastern dressing and a modern point of view. Every selection is guided by craft, comfort and character — never by passing noise.</p><p className="story-urdu">سادگی میں وقار، انتخاب میں پہچان۔</p><button className="dark-cta" onClick={() => goTo('footer')}>GET TO KNOW US <ArrowDownRight size={16}/></button></div></section>
    <section className="newsletter"><p className="eyebrow">A NOTE FROM SALEEM</p><h2>Good taste, <em>delivered.</em></h2><p>Be first to discover new arrivals, considered edits and private releases.</p><form onSubmit={e => { e.preventDefault(); alert('Thank you. Newsletter signup will be connected to a backend in a future phase.') }}><input type="email" required placeholder="Your email address"/><button type="submit">SUBSCRIBE <ArrowRight size={15}/></button></form></section>
    <footer id="footer"><div className="footer-top"><a className="brand footer-brand" href="#"><span>SALEEM</span><small className="urdu">کلاتھ</small></a><p>Considered clothing.<br/>A signature of your own.</p><div className="footer-links"><button onClick={() => goTo('collections')}>Collections</button><button onClick={() => goTo('story')}>Our story</button><a href="mailto:hello@saleemcloth.example">Contact</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SALEEM CLOTH. ALL RIGHTS RESERVED.</span><span>DESIGNED WITH INTENTION <b>✦</b></span></div></footer>
  </main>
}
export default App
