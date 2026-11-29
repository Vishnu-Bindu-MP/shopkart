import { useEffect, useState } from 'react'
import ProductCard from './components/ProductCard'
import AuthForm from './components/AuthForm'
import { CATEGORIES } from './categories'
import { api, getToken, clearToken } from './api'

const USER_KEY = 'shopkart_user'

export default function App() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [category, setCategory] = useState('All')
  const [cartCount, setCartCount] = useState(0)
  const [view, setView] = useState('shop')
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY))
    } catch {
      return null
    }
  })

  function logout() {
    clearToken()
    localStorage.removeItem(USER_KEY)
    setUser(null)
    setView('shop')
  }

  function handleAuth(u) {
    localStorage.setItem(USER_KEY, JSON.stringify(u))
    setUser(u)
    setView('shop')
  }

  useEffect(() => {
    fetch('/api/products')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  useEffect(() => {
    if (getToken()) {
      api('/api/auth/me').catch((err) => {
        if (err.status === 401) logout()
      })
    }
  }, [])

  const tabNames = ['All', ...Object.keys(CATEGORIES)]
  const shown = category === 'All' ? products : products.filter((p) => p.category === category)
  const countFor = (name) =>
    name === 'All' ? products.length : products.filter((p) => p.category === name).length

  return (
    <div id="top">
      <div className="announce">
        Use code <strong>SAVE10</strong> for 10% off orders above ₹500
      </div>

      <header className="header">
        <div className="wrap header-inner">
          <a href="#top" className="logo" aria-label="Shopkart home" onClick={() => setView('shop')}>
            <svg width="36" height="36" viewBox="0 0 36 36" role="img" aria-label="Shopkart logo">
              <rect width="36" height="36" rx="10" fill="#0B6E5F" />
              <path d="M11 14h14l-1.2 12H12.2L11 14z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
              <path d="M14.5 14v-1.5a3.5 3.5 0 017 0V14" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="logo-text">Shop<span>kart</span></span>
          </a>
          <input className="search" aria-label="Search products" placeholder="Search for products" />
          <nav className="nav">
            <a href="#shop" onClick={() => setView('shop')}>Shop</a>
            {user ? (
              <>
                <span className="chip">
                  <span className="avatar">{user.name[0].toUpperCase()}</span>
                  {user.name.split(' ')[0]}
                </span>
                <button className="btn-link" onClick={logout}>Log out</button>
              </>
            ) : (
              <button className="btn-outline" onClick={() => setView('auth')}>Log in</button>
            )}
            <a href="#top" className="cart-pill">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 4h2l2.4 11h10.2L20 7H6" />
                <circle cx="9" cy="19.5" r="1.3" />
                <circle cx="17" cy="19.5" r="1.3" />
              </svg>
              Cart
              <span className="cart-count">{cartCount}</span>
            </a>
          </nav>
        </div>
      </header>

      {view === 'auth' ? (
        <AuthForm onDone={handleAuth} />
      ) : (
        <>
          <section className="hero">
            <div className="wrap hero-inner">
              <div className="hero-text">
                <span className="eyebrow">Welcome to Shopkart</span>
                <h1>Everyday finds, delivered to your door.</h1>
                <p>
                  Browse fashion, accessories, home and gadgets. Sign in, fill your cart, apply a
                  promo code and check out in a few clicks.
                </p>
                <div className="hero-actions">
                  <a href="#shop" className="btn-amber">Shop now</a>
                  <a href="#shop" className="btn-ghost">Browse categories</a>
                </div>
              </div>
              <div className="tiles">
                {Object.entries(CATEGORIES).map(([name, c]) => (
                  <a
                    key={name}
                    href="#shop"
                    className="tile"
                    style={{ background: c.bg, color: c.fg }}
                    onClick={() => setCategory(name)}
                  >
                    <strong>{name}</strong>
                    <span>Explore →</span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="perks">
            <div className="wrap perks-inner">
              <div className="perk"><strong>Save with promo codes</strong><span>Enter a code in your cart before you pay</span></div>
              <div className="perk"><strong>Your cart stays with you</strong><span>Sign in on any device and pick up where you left off</span></div>
              <div className="perk"><strong>Track your orders</strong><span>See every past order in your profile</span></div>
            </div>
          </section>

          <section id="shop" className="wrap shop">
            <div className="shop-head">
              <h2>Shop all products</h2>
              {status === 'ready' && <span className="muted">{shown.length} items</span>}
            </div>

            <div className="tabs">
              {tabNames.map((name) => (
                <button
                  key={name}
                  className={name === category ? 'tab active' : 'tab'}
                  onClick={() => setCategory(name)}
                >
                  {name} ({countFor(name)})
                </button>
              ))}
            </div>

            {status === 'loading' && (
              <p className="notice">Loading products... the first load can take a few seconds while the database wakes up.</p>
            )}
            {status === 'error' && (
              <p className="notice">Could not load products. Please try again in a moment.</p>
            )}
            {status === 'ready' && (
              <div className="grid">
                {shown.map((p) => (
                  <ProductCard key={p.id} product={p} onAdd={() => setCartCount((c) => c + 1)} />
                ))}
              </div>
            )}
          </section>
        </>
      )}

      <footer className="footer">
        <div className="wrap footer-inner">
          <div>
            <span className="footer-brand">Shopkart</span>
            <p>A full-stack portfolio project built with React, Node.js, Express and PostgreSQL.</p>
          </div>
          <div className="footer-links">
            <a href="#shop" onClick={() => setView('shop')}>Shop</a>
            {!user && <a href="#top" onClick={() => setView('auth')}>Log in</a>}
          </div>
        </div>
      </footer>
    </div>
  )
}