import { useState, useEffect } from 'react'
import axios from 'axios'
import ShopCard from './ShopCard'
import { HOCardComponent } from './ShopCard'

const HOC = HOCardComponent(ShopCard);

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Shop (HOC Example)</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <>
          {product.rating.rate>4?  <HOC key={product.id} product={product} />:
                  <ShopCard key={product.id} product={product} />
        }
        </>

        ))}
      </div>
    </div>
  )
}


