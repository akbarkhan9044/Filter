import { useState, useEffect } from 'react'
import axios from 'axios'
import Hero from './Hero'
import ProductCard from './ProductCard'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Hero />
      <div className="py-10 px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 animate-[fadeIn_0.6s_ease]">
          All Products
        </h2>
        <ProductCard products={products} />
      </div>
    </div>
  )
}

export default Home
