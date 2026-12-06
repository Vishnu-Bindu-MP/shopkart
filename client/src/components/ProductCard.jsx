import { useState } from 'react'
import { CATEGORIES } from '../categories'

export default function ProductCard({ product, onAdd }) {
  const [broken, setBroken] = useState(false)
  const colors = CATEGORIES[product.category] || { bg: '#E6E1D5', fg: '#17212B' }
  const price = Number(product.price).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })
  const showImage = product.image_url && !broken

  return (
    <article className="card">
      {showImage ? (
        <img
          className="card-img"
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          onError={() => setBroken(true)}
        />
      ) : (
        <div className="card-tile" style={{ background: colors.bg, color: colors.fg }}>
          <span className="card-initial">{product.name[0]}</span>
          <span className="card-cat">{product.category}</span>
        </div>
      )}
      <div className="card-body">
        {showImage && <span className="card-catline">{product.category}</span>}
        <span className="card-name">{product.name}</span>
        <span className="card-price">₹{price}</span>
        {product.stock > 0 && product.stock <= 5 && (
          <span className="low">Only {product.stock} left</span>
        )}
        <button className="btn-add" onClick={onAdd} disabled={product.stock === 0}>
          {product.stock === 0 ? 'Sold out' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}