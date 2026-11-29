import { useEffect, useState } from 'react'

export default function App() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')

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

  if (status === 'loading') return <p>Loading products...</p>
  if (status === 'error') return <p>Could not load products.</p>

  return (
    <div>
      <h1>Shopkart</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  )
}