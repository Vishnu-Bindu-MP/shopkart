import { useEffect, useState } from 'react'
import { api } from '../api'
import { money } from '../format'

export default function CartView({ cart, onChangeQty, onRemove, onPlaced, onContinue }) {
  const [code, setCode] = useState('')
  const [promo, setPromo] = useState(null)
  const [promoError, setPromoError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setPromo(null)
    setPromoError('')
  }, [cart.total])

  async function applyPromo(e) {
    e.preventDefault()
    setPromoError('')
    try {
      setPromo(await api('/api/cart/promo', { method: 'POST', body: { code } }))
    } catch (err) {
      setPromo(null)
      setPromoError(err.message)
    }
  }

  async function placeOrder() {
    setError('')
    setPlacing(true)
    try {
      const order = await api('/api/orders', {
        method: 'POST',
        body: promo ? { promoCode: promo.code } : {},
      })
      onPlaced(order)
    } catch (err) {
      setError(err.message)
    } finally {
      setPlacing(false)
    }
  }

  if (cart.items.length === 0) {
    return (
      <section className="wrap cart-empty">
        <h2>Your cart is empty</h2>
        <p className="muted">Add a few products and they will show up here.</p>
        <button className="btn-add" onClick={onContinue}>Continue shopping</button>
      </section>
    )
  }

  return (
    <section className="wrap cart-page">
      <div className="cart-items">
        <h2>Your cart</h2>
        {cart.items.map((item) => (
          <article key={item.product_id} className="cart-row">
            <div className="cart-info">
              <span className="card-name">{item.name}</span>
              <span className="muted">{money(item.price)} each</span>
            </div>
            <div className="qty">
              <button aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => onChangeQty(item.product_id, item.quantity - 1)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label="Increase quantity" onClick={() => onChangeQty(item.product_id, item.quantity + 1)}>+</button>
            </div>
            <span className="line">{money(item.line_total)}</span>
            <button className="btn-link" onClick={() => onRemove(item.product_id)}>Remove</button>
          </article>
        ))}
      </div>

      <aside className="summary">
        <h3>Order summary</h3>
        <div className="row"><span>Subtotal</span><span>{money(cart.total)}</span></div>
        {promo && <div className="row save"><span>Promo {promo.code}</span><span>−{money(promo.discount)}</span></div>}
        <div className="row total"><span>Total</span><span>{money(promo ? promo.total : cart.total)}</span></div>

        <form className="promo" onSubmit={applyPromo}>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
          <button type="submit" className="btn-outline">Apply</button>
        </form>
        {promoError && <p className="form-error" role="alert">{promoError}</p>}
        {promo && <p className="ok">Code {promo.code} applied</p>}
        {error && <p className="form-error" role="alert">{error}</p>}

        <button className="btn-add" onClick={placeOrder} disabled={placing}>
          {placing ? 'Placing order...' : 'Place order'}
        </button>
      </aside>
    </section>
  )
}