import { useState, useEffect } from 'react'
import axios from 'axios'

export default function withProductData(WrappedComponent) {
  return function WithProductData(props) {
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

    return <WrappedComponent {...props} products={products} />
  }
}
