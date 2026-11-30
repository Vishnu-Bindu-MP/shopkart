import { money } from '../format'

export default function OrderDone({ order, onContinue }) {
  return (
    <section className="wrap done">
      <div className="done-card">
        <h2>Thank you! Your order is placed.</h2>
        <p className="muted">Order #{order.id}</p>
        <ul>
          {order.items.map((i) => (
            <li key={i.productId}>
              <span>{i.name} × {i.quantity}</span>
              <span>{money(i.unitPrice * i.quantity)}</span>
            </li>
          ))}
        </ul>
        {Number(order.discount) > 0 && (
          <div className="row save"><span>Promo {order.promo_code}</span><span>−{money(order.discount)}</span></div>
        )}
        <div className="row total"><span>Total paid</span><span>{money(order.total)}</span></div>
        <button className="btn-add" onClick={onContinue}>Continue shopping</button>
      </div>
    </section>
  )
}