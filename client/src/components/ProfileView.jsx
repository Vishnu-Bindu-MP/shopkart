import { useEffect, useState } from 'react'
import { api } from '../api'
import { money } from '../format'

const shortDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function ProfileView() {
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState(null)
  const [items, setItems] = useState({})
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api('/api/auth/me'), api('/api/orders')])
      .then(([me, list]) => {
        setProfile(me.user)
        setOrders(list)
      })
      .catch((err) => setError(err.message))
  }, [])

  async function toggleItems(id) {
    if (items[id]) {
      setItems({ ...items, [id]: null })
      return
    }
    try {
      const detail = await api(`/api/orders/${id}`)
      setItems({ ...items, [id]: detail.items })
    } catch (err) {
      setError(err.message)
    }
  }

  if (error) return <p className="wrap notice">{error}</p>
  if (!profile || !orders) return <p className="wrap notice">Loading your profile...</p>

  return (
    <section className="wrap profile-page">
      <aside className="profile-card">
        <div className="avatar-lg">{profile.name[0].toUpperCase()}</div>
        <div className="profile-id">
          <strong>{profile.name}</strong>
          <span className="muted">{profile.email}</span>
        </div>
        <span className="muted small">
          Member since{' '}
          {new Date(profile.created_at).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
        </span>
      </aside>

      <div className="orders">
        <h2>My orders</h2>
        {orders.length === 0 && <p className="muted">You have not placed any orders yet.</p>}
        {orders.map((o) => (
          <article key={o.id} className="order-card">
            <div className="order-top">
              <div className="order-id">
                <strong>Order #{o.id}</strong>
                <span className="muted small">{shortDate(o.created_at)}</span>
                {o.promo_code && (
                  <span className="ok small">Promo {o.promo_code} applied: −{money(o.discount)}</span>
                )}
              </div>
              <div className="order-right">
                <span className="status">{o.status}</span>
                <span className="line">{money(o.total)}</span>
              </div>
            </div>
            <button className="link" onClick={() => toggleItems(o.id)}>
              {items[o.id] ? 'Hide items' : 'View items'}
            </button>
            {items[o.id] && (
              <ul className="order-items">
                {items[o.id].map((i) => (
                  <li key={i.product_id}>
                    <span>{i.name} × {i.quantity}</span>
                    <span>{money(i.unit_price * i.quantity)}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}